const mongoose = require('mongoose');
const Complaint = require('../models/Complaint');

const escapeRegex = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const formatValidationError = (error) => {
  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map((err) => err.message);
    return {
      status: 400,
      message: errors.join(', '),
      errors,
    };
  }
  return null;
};

/**
 * POST /api/complaints
 * Submit a new complaint. Initial status is always forced to "Pending".
 */
const createComplaint = async (req, res) => {
  try {
    const { studentName, rollNumber, email, category, location, description } =
      req.body;

    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: 'Pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      data: complaint,
    });
  } catch (error) {
    const validation = formatValidationError(error);
    if (validation) {
      return res.status(validation.status).json({
        success: false,
        message: validation.message,
        errors: validation.errors,
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Failed to submit complaint',
      error: error.message,
    });
  }
};

/**
 * GET /api/complaints
 * Get all complaints with optional rollNumber search, category, and status filters.
 */
const getAllComplaints = async (req, res) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};

    if (rollNumber && rollNumber.trim()) {
      filter.rollNumber = {
        $regex: escapeRegex(rollNumber.trim()),
        $options: 'i',
      };
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (status && status !== 'All') {
      filter.status = status;
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch complaints',
      error: error.message,
    });
  }
};

/**
 * GET /api/complaints/:id
 * Get complete details for a single complaint.
 */
const getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint ID format',
      });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch complaint details',
      error: error.message,
    });
  }
};

/**
 * PUT /api/complaints/:id
 * Update complaint details and/or status.
 */
const updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint ID format',
      });
    }

    const allowedFields = [
      'studentName',
      'rollNumber',
      'email',
      'category',
      'location',
      'description',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update',
      });
    }

    const updatedComplaint = await Complaint.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedComplaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Complaint updated successfully',
      data: updatedComplaint,
    });
  } catch (error) {
    const validation = formatValidationError(error);
    if (validation) {
      return res.status(validation.status).json({
        success: false,
        message: validation.message,
        errors: validation.errors,
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Failed to update complaint',
      error: error.message,
    });
  }
};

/**
 * DELETE /api/complaints/:id
 * Delete a complaint by ID.
 */
const deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint ID format',
      });
    }

    const deletedComplaint = await Complaint.findByIdAndDelete(id);

    if (!deletedComplaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Complaint deleted successfully',
      data: deletedComplaint,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to delete complaint',
      error: error.message,
    });
  }
};

module.exports = {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
};
