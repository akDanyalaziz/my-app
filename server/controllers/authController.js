import jwt from 'jsonwebtoken';
import User from '../models/user.js';
import bcrypt from 'bcrypt';


const login = async (req, res) => {
    //verify user credentials 
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ success: false, error: 'User does not exist' });
        }

        // Check if user account is pending approval
        if (user.status === 'pending') {
            return res.status(403).json({ success: false, error: 'Your account is pending admin approval. Please wait.' });
        }

        // Check if user account is rejected
        if (user.status === 'rejected') {
            return res.status(403).json({ success: false, error: 'Your registration has been rejected. Contact admin.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(404).json({ success: false, error: 'wrong password' });
        }
        const token = jwt.sign({ _id: user._id, role: user.role },
            process.env.JWT_KEY, { expiresIn: '10d' }

        )
        res.status(200).json({
            success: true,
            token,
            user: { _id: user._id, name: user.name, role: user.role },
        });

    } catch (error) {

        res.status(500).json({ success: false, error: error.message })
    }

}

// Student self-registration
const register = async (req, res) => {
    try {
        const { name, email, password, registrationNo, university } = req.body;

        // Check if email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, error: 'Email already registered' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user with pending status
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: 'user',
            registrationNo,
            university,
            status: 'pending',
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: 'Registration submitted! Your account is pending admin approval.',
        });

    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Get all student registrations (admin only)
const getRegistrations = async (req, res) => {
    try {
        const students = await User.find({ role: 'user' })
            .select('-password')
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, students });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Approve student registration (admin only)
const approveStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndUpdate(
            id,
            { status: 'active' },
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        res.status(200).json({ success: true, message: 'Student approved successfully', user });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Reject student registration (admin only)
const rejectStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndUpdate(
            id,
            { status: 'rejected' },
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        res.status(200).json({ success: true, message: 'Student rejected', user });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Delete student (admin only)
const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        res.status(200).json({ success: true, message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Change password (authenticated user)
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ success: false, error: 'Current password and new password are required' });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ success: false, error: 'New password must be at least 6 characters' });
        }

        // Get user with password field
        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        // Verify current password
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, error: 'Current password is incorrect' });
        }

        // Hash and save new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.updatedAt = Date.now();
        await user.save();

        res.status(200).json({ success: true, message: 'Password changed successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Get full profile for the authenticated user
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }
        res.status(200).json({ success: true, user });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Update profile for the authenticated user
const updateProfile = async (req, res) => {
    try {
        const allowedFields = ['name', 'phone', 'department', 'semester', 'batch', 'address', 'dob'];
        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ success: false, error: 'No valid fields to update' });
        }

        updates.updatedAt = Date.now();

        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $set: updates },
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        res.status(200).json({ success: true, message: 'Profile updated successfully', user });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

const verify = (req, res) => {
    return res.status(200).json({ success: true, user: req.user })
}
export { login, register, verify, getRegistrations, approveStudent, rejectStudent, deleteStudent, changePassword, getProfile, updateProfile };