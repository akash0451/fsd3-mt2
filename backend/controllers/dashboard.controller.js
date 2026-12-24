const Complaint = require('../models/Complaint');

/**
 * GET /api/dashboard
 * Return total, pending, in-progress, and resolved complaint counts.
 */
const getDashboardStats = async (req, res) => {
  try {
    const [totalComplaints, pendingComplaints, inProgressComplaints, resolvedComplaints] =
      await Promise.all([
        Complaint.countDocuments(),
        Complaint.countDocuments({ status: 'Pending' }),
        Complaint.countDocuments({ status: 'In Progress' }),
        Complaint.countDocuments({ status: 'Resolved' }),
      ]);

    const stats = {
      totalComplaints,
      pendingComplaints,
      inProgressComplaints,
      resolvedComplaints,
    };

    return res.status(200).json({
      success: true,
      ...stats,
      data: stats,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics',
      error: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};
