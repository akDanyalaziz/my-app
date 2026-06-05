import Complaint from '../models/complaint.js';
import User from '../models/user.js';

// ========== STUDENT ENDPOINTS ==========

// Create a new complaint (student)
const createComplaint = async (req, res) => {
    try {
        const { title, description, category, priority } = req.body;
        const userId = req.user._id;

        const complaint = new Complaint({
            userId,
            title,
            description,
            category,
            priority: priority || 'Medium',
        });

        await complaint.save();

        const populated = await Complaint.findById(complaint._id).populate('userId', 'name email registrationNo');

        res.status(201).json({
            success: true,
            message: 'Complaint submitted successfully',
            complaint: populated,
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Get complaints for logged-in student
const getMyComplaints = async (req, res) => {
    try {
        const userId = req.user._id;
        const complaints = await Complaint.find({ userId })
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, complaints });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========== ADMIN ENDPOINTS ==========

// Get ALL complaints (admin)
const getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find()
            .populate('userId', 'name email registrationNo university')
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, complaints });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Get single complaint by ID
const getComplaintById = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id)
            .populate('userId', 'name email registrationNo university');

        if (!complaint) {
            return res.status(404).json({ success: false, error: 'Complaint not found' });
        }

        res.status(200).json({ success: true, complaint });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Update complaint status (admin)
const updateComplaintStatus = async (req, res) => {
    try {
        const { status, remark } = req.body;
        const complaintId = req.params.id;

        const updateData = {};
        if (status) updateData.status = status;

        const complaint = await Complaint.findById(complaintId);
        if (!complaint) {
            return res.status(404).json({ success: false, error: 'Complaint not found' });
        }

        if (status) complaint.status = status;

        if (remark && remark.trim()) {
            complaint.remarks.push({
                by: req.user.name || 'Admin',
                byUserId: req.user._id,
                text: remark,
            });
        }

        await complaint.save();

        const updated = await Complaint.findById(complaintId)
            .populate('userId', 'name email registrationNo university');

        res.status(200).json({
            success: true,
            message: 'Complaint updated successfully',
            complaint: updated,
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Delete complaint (admin)
const deleteComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findByIdAndDelete(req.params.id);
        if (!complaint) {
            return res.status(404).json({ success: false, error: 'Complaint not found' });
        }
        res.status(200).json({ success: true, message: 'Complaint deleted' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// ========== DASHBOARD / ANALYTICS ENDPOINTS ==========

// Get dashboard stats (admin)
const getDashboardStats = async (req, res) => {
    try {
        const totalComplaints = await Complaint.countDocuments();
        const pending = await Complaint.countDocuments({ status: 'Pending' });
        const inProgress = await Complaint.countDocuments({ status: 'In Progress' });
        const resolved = await Complaint.countDocuments({ status: 'Resolved' });
        const rejected = await Complaint.countDocuments({ status: 'Rejected' });
        const totalStudents = await User.countDocuments({ role: 'user' });
        const pendingStudents = await User.countDocuments({ role: 'user', status: 'pending' });

        // Category breakdown
        const categoryStats = await Complaint.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
        ]);

        const categoryBreakdown = categoryStats.map(cat => ({
            name: cat._id,
            count: cat.count,
            percentage: totalComplaints > 0 ? Math.round((cat.count / totalComplaints) * 100) : 0,
        }));

        // Priority breakdown
        const priorityStats = await Complaint.aggregate([
            { $group: { _id: '$priority', count: { $sum: 1 } } },
        ]);

        // Recent complaints (latest 6)
        const recentComplaints = await Complaint.find()
            .populate('userId', 'name email')
            .sort({ createdAt: -1 })
            .limit(6);

        // Monthly data (last 7 months)
        const sevenMonthsAgo = new Date();
        sevenMonthsAgo.setMonth(sevenMonthsAgo.getMonth() - 6);
        sevenMonthsAgo.setDate(1);
        sevenMonthsAgo.setHours(0, 0, 0, 0);

        const monthlyAgg = await Complaint.aggregate([
            { $match: { createdAt: { $gte: sevenMonthsAgo } } },
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' },
                    },
                    total: { $sum: 1 },
                    resolved: {
                        $sum: { $cond: [{ $eq: ['$status', 'Resolved'] }, 1, 0] },
                    },
                    pending: {
                        $sum: { $cond: [{ $eq: ['$status', 'Pending'] }, 1, 0] },
                    },
                    rejected: {
                        $sum: { $cond: [{ $eq: ['$status', 'Rejected'] }, 1, 0] },
                    },
                },
            },
            { $sort: { '_id.year': 1, '_id.month': 1 } },
        ]);

        const monthNames = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthlyData = monthlyAgg.map(m => ({
            month: monthNames[m._id.month],
            year: m._id.year,
            received: m.total,
            resolved: m.resolved,
            pending: m.pending,
            rejected: m.rejected,
        }));

        // Average resolution time (for resolved complaints)
        const resolvedComplaints = await Complaint.find({ status: 'Resolved' });
        let avgResolutionDays = 0;
        if (resolvedComplaints.length > 0) {
            const totalDays = resolvedComplaints.reduce((sum, c) => {
                const created = new Date(c.createdAt);
                const updated = new Date(c.updatedAt);
                return sum + ((updated - created) / (1000 * 60 * 60 * 24));
            }, 0);
            avgResolutionDays = (totalDays / resolvedComplaints.length).toFixed(1);
        }

        res.status(200).json({
            success: true,
            stats: {
                totalComplaints,
                pending,
                inProgress,
                resolved,
                rejected,
                totalStudents,
                pendingStudents,
                resolutionRate: totalComplaints > 0 ? Math.round((resolved / totalComplaints) * 100) : 0,
                avgResolutionDays,
            },
            categoryBreakdown,
            priorityStats: priorityStats.map(p => ({
                priority: p._id,
                count: p.count,
                percentage: totalComplaints > 0 ? Math.round((p.count / totalComplaints) * 100) : 0,
            })),
            recentComplaints,
            monthlyData,
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    getComplaintById,
    updateComplaintStatus,
    deleteComplaint,
    getDashboardStats,
};
