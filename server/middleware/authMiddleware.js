import jwt from 'jsonwebtoken'
import User from '../models/user.js'

const verifyUser = async (req, res, next) => {

    try{
        const token = req.headers.authorization.split(" ")[1];
        if(!token){
            return res.status(404).json({success: false, error: 'No token provided'})
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if(!decoded){
            return res.status(404).json({success: false, error: 'Invalid token'})
        }
        const user = await User.findById({_id: decoded.id}).select('-password')

        if(!user){
            return res.status(404).json({success: false, error: 'User not found'})
        }
        req.user = user
        next()

    } catch(error){
        return res.status(500).json({success: false, error: 'Server Error'})
}
}
export default verifyUser;