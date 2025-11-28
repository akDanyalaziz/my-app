import express from 'express'
import {login, verify} from '../controllers/authController.js'
import authMiddleware from '../middleware/authMiddleware.js'



const Router = express.Router()

Router.post('/login', login)
Router.get('/verify', authMiddleware, verify)

export default Router;