const express = require('express');
const {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');
const {
  createApplicationValidator,
  updateApplicationValidator,
  idParamValidator,
  listApplicationsValidator,
} = require('../validators/applicationValidators');
const validateRequest = require('../middleware/validateMiddleware');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(listApplicationsValidator, validateRequest, getApplications)
  .post(createApplicationValidator, validateRequest, createApplication);

router
  .route('/:id')
  .get(idParamValidator, validateRequest, getApplicationById)
  .put(updateApplicationValidator, validateRequest, updateApplication)
  .delete(idParamValidator, validateRequest, deleteApplication);

module.exports = router;
