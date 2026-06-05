import express from 'express'
import {login, register, verify, getRegistrations, approveStudent, rejectStudent, deleteStudent, changePassword, getProfile, updateProfile} from '../controllers/authController.js'
import authMiddleware from '../middleware/authMiddleware.js'



const Router = express.Router()

Router.post('/login', login)
Router.post('/register', register)
Router.get('/verify', authMiddleware, verify)

// Admin routes for student management
Router.get('/students', authMiddleware, getRegistrations)
Router.put('/students/:id/approve', authMiddleware, approveStudent)
Router.put('/students/:id/reject', authMiddleware, rejectStudent)
Router.delete('/students/:id', authMiddleware, deleteStudent)

// Password change
Router.put('/change-password', authMiddleware, changePassword)

// Profile routes
Router.get('/profile', authMiddleware, getProfile)
Router.put('/profile', authMiddleware, updateProfile)

export default Router;