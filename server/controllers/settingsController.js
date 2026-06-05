import Settings from "../models/settings.js";

// Get current user's settings (creates defaults if none exist)
const getSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne({ userId: req.user._id });

        if (!settings) {
            settings = await Settings.create({ userId: req.user._id });
        }

        res.status(200).json({ success: true, settings });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Update one or more settings fields
const updateSettings = async (req, res) => {
    try {
        const allowedFields = [
            "emailNotifications",
            "inAppNotifications",
            "autoAssignComplaints",
            "escalationAlerts",
            "weeklyReport",
            "smsNotifications",
            "darkMode",
        ];

        // Filter request body to only allowed fields
        const updates = {};
        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ success: false, error: "No valid fields to update" });
        }

        let settings = await Settings.findOneAndUpdate(
            { userId: req.user._id },
            { $set: updates },
            { new: true, upsert: true }
        );

        res.status(200).json({ success: true, settings });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export { getSettings, updateSettings };
