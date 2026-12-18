const { Application, APPLICATION_STATUSES } = require('../models/Application');
const ApiError = require('../utils/ApiError');

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildStatsSummary(groupedCounts) {
  const stats = {
    total: 0,
    Applied: 0,
    Shortlisted: 0,
    Interview: 0,
    Selected: 0,
    Rejected: 0,
  };

  for (const row of groupedCounts) {
    if (APPLICATION_STATUSES.includes(row._id)) {
      stats[row._id] = row.count;
    }
    stats.total += row.count;
  }

  return stats;
}

/**
 * GET /api/applications
 * Lists authenticated user's applications (with optional search & status filter)
 * alongside overall status statistics for the user.
 */
async function getApplications(req, res, next) {
  try {
    const {
      search = '',
      status = 'All',
      startDate,
      endDate,
      sortBy = 'appliedDate',
      sortOrder = 'desc',
    } = req.query;
    const filter = { user: req.user._id };

    if (status && status !== 'All') {
      filter.status = status;
    }

    if (startDate || endDate) {
      filter.appliedDate = {};
      if (startDate) {
        filter.appliedDate.$gte = new Date(startDate);
      }
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        filter.appliedDate.$lte = end;
      }
    }

    const trimmedSearch = search.trim();
    if (trimmedSearch) {
      const pattern = new RegExp(escapeRegex(trimmedSearch), 'i');
      filter.$or = [{ company: pattern }, { role: pattern }];
    }

    const direction = sortOrder === 'asc' ? 1 : -1;
    const sortSpec =
      sortBy === 'appliedDate'
        ? { appliedDate: direction, createdAt: direction }
        : { [sortBy]: direction, appliedDate: -1 };

    const [applications, groupedCounts] = await Promise.all([
      Application.find(filter).sort(sortSpec),
      Application.aggregate([
        { $match: { user: req.user._id } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
    ]);

    res.status(200).json({
      success: true,
      data: {
        applications,
        stats: buildStatsSummary(groupedCounts),
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/applications/:id
 */
async function getApplicationById(req, res, next) {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      return next(new ApiError(404, 'Application not found'));
    }

    res.status(200).json({
      success: true,
      data: { application },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/applications
 */
async function createApplication(req, res, next) {
  try {
    const { company, role, status, package: pkg, location, appliedDate, notes } = req.body;

    const application = await Application.create({
      user: req.user._id,
      company,
      role,
      status: status || 'Applied',
      package: pkg ?? '',
      location: location ?? '',
      appliedDate,
      notes: notes ?? '',
    });

    res.status(201).json({
      success: true,
      message: 'Application added successfully',
      data: { application },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/applications/:id
 */
async function updateApplication(req, res, next) {
  try {
    const allowedFields = ['company', 'role', 'status', 'package', 'location', 'appliedDate', 'notes'];
    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field) && req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!application) {
      return next(new ApiError(404, 'Application not found'));
    }

    res.status(200).json({
      success: true,
      message: 'Application updated successfully',
      data: { application },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/applications/:id
 */
async function deleteApplication(req, res, next) {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      return next(new ApiError(404, 'Application not found'));
    }

    res.status(200).json({
      success: true,
      message: 'Application deleted successfully',
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
};
