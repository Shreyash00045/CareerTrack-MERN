const { Interview, INTERVIEW_STATUSES } = require('../models/Interview');
const { Application } = require('../models/Application');
const ApiError = require('../utils/ApiError');

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildInterviewStats(grouped) {
  const stats = {
    total: 0,
    Upcoming: 0,
    Completed: 0,
  };

  for (const row of grouped) {
    if (INTERVIEW_STATUSES.includes(row._id)) {
      stats[row._id] = row.count;
    }
    stats.total += row.count;
  }

  return stats;
}

async function validateApplicationOwnership(applicationId, userId) {
  if (!applicationId) {
    return null;
  }

  const application = await Application.findOne({
    _id: applicationId,
    user: userId,
  }).select('_id');

  if (!application) {
    throw new ApiError(404, 'Application not found');
  }

  return application._id;
}

/**
 * GET /api/interviews
 */
async function getInterviews(req, res, next) {
  try {
    const { search = '', status = 'All' } = req.query;
    const filter = { user: req.user._id };

    if (status && status !== 'All') {
      filter.status = status;
    }

    const trimmedSearch = search.trim();
    if (trimmedSearch) {
      const pattern = new RegExp(escapeRegex(trimmedSearch), 'i');
      filter.$or = [{ company: pattern }, { role: pattern }, { round: pattern }];
    }

    const [interviews, grouped] = await Promise.all([
      Interview.find(filter).sort({ status: -1, interviewDate: 1 }),
      Interview.aggregate([
        { $match: { user: req.user._id } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
    ]);

    res.status(200).json({
      success: true,
      data: {
        interviews,
        stats: buildInterviewStats(grouped),
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/interviews
 */
async function createInterview(req, res, next) {
  try {
    const {
      application,
      company,
      role,
      round,
      interviewDate,
      meetingLink,
      status,
      notes,
    } = req.body;

    const ownedApplicationId = await validateApplicationOwnership(application, req.user._id);

    const interview = await Interview.create({
      user: req.user._id,
      application: ownedApplicationId,
      company,
      role,
      round,
      interviewDate,
      meetingLink: meetingLink ?? '',
      status: status || 'Upcoming',
      notes: notes ?? '',
    });

    res.status(201).json({
      success: true,
      message: 'Interview scheduled successfully',
      data: { interview },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/interviews/:id
 */
async function updateInterview(req, res, next) {
  try {
    const allowedFields = [
      'company',
      'role',
      'round',
      'interviewDate',
      'meetingLink',
      'status',
      'notes',
    ];
    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field) && req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.prototype.hasOwnProperty.call(req.body, 'application') && req.body.application !== undefined) {
      updates.application = await validateApplicationOwnership(req.body.application, req.user._id);
    }

    const interview = await Interview.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!interview) {
      return next(new ApiError(404, 'Interview not found'));
    }

    res.status(200).json({
      success: true,
      message: 'Interview updated successfully',
      data: { interview },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/interviews/:id
 */
async function deleteInterview(req, res, next) {
  try {
    const interview = await Interview.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!interview) {
      return next(new ApiError(404, 'Interview not found'));
    }

    res.status(200).json({
      success: true,
      message: 'Interview deleted successfully',
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getInterviews,
  createInterview,
  updateInterview,
  deleteInterview,
};
