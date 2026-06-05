import  mongoose from "mongoose";


const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
         password: {
            type: String,
            required: true,
        },
        role:{
            type: String, enum:["admin","user"], required:true
        },
        registrationNo: {
            type: String,
        },
        university: {
            type: String,
        },
        status: {
            type: String,
            enum: ["pending", "active", "rejected"],
            default: "active",
        },
        phone: {
            type: String,
        },
        department: {
            type: String,
        },
        semester: {
            type: String,
        },
        batch: {
            type: String,
        },
        address: {
            type: String,
        },
        dob: {
            type: String,
        },
        profileImage: {
            type: String,
        },
        createAt:{type: Date, default: Date.now},
        updatedAt:{type: Date, default: Date.now}
    },
    { timestamps: true
    }
);

const User = mongoose.model("User",userSchema)
export default User