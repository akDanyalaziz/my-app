import express from 'express';
import {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    getComplaintById,
    updateComplaintStatus,
    deleteComplaint,
    getDashboardStats,
} from '../controllers/complaintController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const Router = express.Router();

// Student routes
Router.post('/', authMiddleware, createComplaint);
Router.get('/my', authMiddleware, getMyComplaints);

// Admin routes
Router.get('/all', authMiddleware, getAllComplaints);
Router.get('/stats', authMiddleware, getDashboardStats);
Router.get('/:id', authMiddleware, getComplaintById);
Router.put('/:id', authMiddleware, updateComplaintStatus);
Router.delete('/:id', authMiddleware, deleteComplaint);

export default Router;
