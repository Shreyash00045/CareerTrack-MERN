const { body, param, query } = require('express-validator');
const { APPLICATION_STATUSES } = require('../models/Application');

const createApplicationValidator = [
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
  body('status')
    .optional()
    .isIn(APPLICATION_STATUSES)
    .withMessage(`Status must be one of: ${APPLICATION_STATUSES.join(', ')}`),
  body('package')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 80 })
    .withMessage('Package details cannot exceed 80 characters'),
  body('location')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 120 })
    .withMessage('Location cannot exceed 120 characters'),
  body('appliedDate')
    .notEmpty()
    .withMessage('Application date is required')
    .isISO8601()
    .withMessage('Please provide a valid application date'),
  body('notes')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Notes cannot exceed 2000 characters'),
];

const updateApplicationValidator = [
  param('id').isMongoId().withMessage('Invalid application ID'),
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
  body('status')
    .optional()
    .isIn(APPLICATION_STATUSES)
    .withMessage(`Status must be one of: ${APPLICATION_STATUSES.join(', ')}`),
  body('package')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 80 })
    .withMessage('Package details cannot exceed 80 characters'),
  body('location')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 120 })
    .withMessage('Location cannot exceed 120 characters'),
  body('appliedDate')
    .optional()
    .isISO8601()
    .withMessage('Please provide a valid application date'),
  body('notes')
    .optional({ values: 'null' })
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Notes cannot exceed 2000 characters'),
];

const idParamValidator = [
  param('id').isMongoId().withMessage('Invalid application ID'),
];

const listApplicationsValidator = [
  query('status')
    .optional()
    .custom((value) => {
      if (!value || value === 'All') return true;
      if (!APPLICATION_STATUSES.includes(value)) {
        throw new Error(`Invalid status filter. Allowed: All, ${APPLICATION_STATUSES.join(', ')}`);
      }
      return true;
    }),
  query('search').optional().trim().isLength({ max: 120 }),
  query('startDate').optional().isISO8601().withMessage('Invalid startDate filter'),
  query('endDate').optional().isISO8601().withMessage('Invalid endDate filter'),
  query('sortBy')
    .optional()
    .isIn(['appliedDate', 'company', 'role', 'status', 'createdAt'])
    .withMessage('Invalid sortBy field'),
  query('sortOrder')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('sortOrder must be asc or desc'),
];

module.exports = {
  createApplicationValidator,
  updateApplicationValidator,
  idParamValidator,
  listApplicationsValidator,
};
