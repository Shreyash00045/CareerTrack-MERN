const mongoose = require('mongoose');

const INTERVIEW_STATUSES = ['Upcoming', 'Completed'];

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
      default: null,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: [120, 'Company name cannot exceed 120 characters'],
    },
    role: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
      maxlength: [120, 'Job role cannot exceed 120 characters'],
    },
    round: {
      type: String,
      required: [true, 'Interview round is required'],
      trim: true,
      maxlength: [80, 'Interview round cannot exceed 80 characters'],
    },
    interviewDate: {
      type: Date,
      required: [true, 'Interview date is required'],
    },
    meetingLink: {
      type: String,
      trim: true,
      maxlength: [500, 'Meeting link cannot exceed 500 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: {
        values: INTERVIEW_STATUSES,
        message: 'Status must be Upcoming or Completed',
      },
      default: 'Upcoming',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [2000, 'Preparation notes cannot exceed 2000 characters'],
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

interviewSchema.index({ user: 1, interviewDate: 1 });
interviewSchema.index({ user: 1, status: 1 });

module.exports = {
  Interview: mongoose.model('Interview', interviewSchema),
  INTERVIEW_STATUSES,
};
