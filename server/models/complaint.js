import mongoose from "mongoose";

const remarkSchema = new mongoose.Schema({
    by: { type: String, required: true },
    byUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

const complaintSchema = new mongoose.Schema(
    {
        complaintId: {
            type: String,
            unique: true,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            enum: ["Academic", "Admin", "Hostel", "Library", "Transport", "Other"],
            required: true,
        },
        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium",
        },
        status: {
            type: String,
            enum: ["Pending", "In Progress", "Resolved", "Rejected"],
            default: "Pending",
        },
        remarks: [remarkSchema],
    },
    { timestamps: true }
);

// Auto-generate complaintId before saving
complaintSchema.pre('save', async function (next) {
    if (!this.complaintId) {
        const count = await mongoose.model('Complaint').countDocuments();
        this.complaintId = `#${1001 + count}`;
    }
    next();
});

const Complaint = mongoose.model("Complaint", complaintSchema);
export default Complaint;
