const express = require('express');
const {
  getInterviews,
  createInterview,
  updateInterview,
  deleteInterview,
} = require('../controllers/interviewController');
const {
  createInterviewValidator,
  updateInterviewValidator,
  interviewIdValidator,
  listInterviewsValidator,
} = require('../validators/interviewValidators');
const validateRequest = require('../middleware/validateMiddleware');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(listInterviewsValidator, validateRequest, getInterviews)
  .post(createInterviewValidator, validateRequest, createInterview);

router
  .route('/:id')
  .put(updateInterviewValidator, validateRequest, updateInterview)
  .delete(interviewIdValidator, validateRequest, deleteInterview);

module.exports = router;
