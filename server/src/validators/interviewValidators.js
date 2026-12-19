const { body, param, query } = require('express-validator');
const { INTERVIEW_STATUSES } = require('../models/Interview');

function validateOptionalUrl(value) {
  if (!value) return true;
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error('Meeting link must be a valid URL starting with http:// or https://');
  }
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    throw new Error('Meeting link must use http:// or https://');
  }
  return true;
}

const createInterviewValidator = [
  body('company')
    .trim()
    .notEmpty()
    .withMessage('Company name is required')
    .isLength({ max: 120 })
    .withMessage('Company name cannot exceed 120 characters'),
  body('role')
    .trim()
    .notEmpty()
    .withMessage('Job role is required')
    .isLength({ max: 120 })
    .withMessage('Job role cannot exceed 120 characters'),
  body('round')
    .trim()
    .notEmpty()
    .withMessage('Interview round is required')
    .isLength({ max: 80 })
    .withMessage('Interview round cannot exceed 80 characters'),
  body('interviewDate')
    .notEmpty()
    .withMessage('Interview date and time are required')
    .isISO8601()
    .withMessage('Please provide a valid interview date'),
  body('meetingLink')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 500 })
    .withMessage('Meeting link cannot exceed 500 characters')
    .custom(validateOptionalUrl),
  body('status')
    .optional()
    .isIn(INTERVIEW_STATUSES)
    .withMessage(`Status must be one of: ${INTERVIEW_STATUSES.join(', ')}`),
  body('notes')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Preparation notes cannot exceed 2000 characters'),
  body('application')
    .optional({ values: 'null' })
    .isMongoId()
    .withMessage('Invalid application reference'),
];

const updateInterviewValidator = [
  param('id').isMongoId().withMessage('Invalid interview ID'),
  body('application')
    .optional({ values: 'null' })
    .isMongoId()
    .withMessage('Invalid application reference'),
  body('company')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Company name cannot be empty')
    .isLength({ max: 120 })
    .withMessage('Company name cannot exceed 120 characters'),
  body('role')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Job role cannot be empty')
    .isLength({ max: 120 })
    .withMessage('Job role cannot exceed 120 characters'),
  body('round')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Interview round cannot be empty')
    .isLength({ max: 80 })
    .withMessage('Interview round cannot exceed 80 characters'),
  body('interviewDate')
    .optional()
    .isISO8601()
    .withMessage('Please provide a valid interview date'),
  body('meetingLink')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 500 })
    .withMessage('Meeting link cannot exceed 500 characters')
    .custom(validateOptionalUrl),
  body('status')
    .optional()
    .isIn(INTERVIEW_STATUSES)
    .withMessage(`Status must be one of: ${INTERVIEW_STATUSES.join(', ')}`),
  body('notes')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Preparation notes cannot exceed 2000 characters'),
];

const interviewIdValidator = [
  param('id').isMongoId().withMessage('Invalid interview ID'),
];

const listInterviewsValidator = [
  query('status')
    .optional()
    .custom((value) => {
      if (!value || value === 'All') return true;
      if (!INTERVIEW_STATUSES.includes(value)) {
        throw new Error(`Invalid status filter. Allowed: All, ${INTERVIEW_STATUSES.join(', ')}`);
      }
      return true;
    }),
  query('search').optional().trim().isLength({ max: 120 }),
];

module.exports = {
  createInterviewValidator,
  updateInterviewValidator,
  interviewIdValidator,
  listInterviewsValidator,
};
