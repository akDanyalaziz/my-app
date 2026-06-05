import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
        },
        emailNotifications: {
            type: Boolean,
            default: true,
        },
        inAppNotifications: {
            type: Boolean,
            default: true,
        },
        autoAssignComplaints: {
            type: Boolean,
            default: false,
        },
        escalationAlerts: {
            type: Boolean,
            default: true,
        },
        weeklyReport: {
            type: Boolean,
            default: true,
        },
        smsNotifications: {
            type: Boolean,
            default: false,
        },
        darkMode: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

const Settings = mongoose.model("Settings", settingsSchema);
export default Settings;
