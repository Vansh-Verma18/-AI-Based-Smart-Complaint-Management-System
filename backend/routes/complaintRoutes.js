const express = require('express');
const router = express.Router();
const {
  addComplaint,
  getAllComplaints,
  getComplaint,
  updateComplaintStatus,
  deleteComplaint,
  searchByLocation
} = require('../controllers/complaintController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(getAllComplaints)
  .post(addComplaint);

router.get('/search', searchByLocation);

router.route('/:id')
  .get(getComplaint)
  .put(protect, updateComplaintStatus)
  .delete(protect, deleteComplaint);

module.exports = router;
