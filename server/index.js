import express from "express";

import dotenv from "dotenv";
import cors from 'cors';
import authRouter from './routes/auth.js'
import complaintRouter from './routes/complaint.js'
import settingsRouter from './routes/settings.js'
import connectToDatabase from './db/db.js'


dotenv.config();
connectToDatabase();



const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRouter);
app.use('/api/complaints', complaintRouter);
app.use('/api/settings', settingsRouter);









// Simple route
app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>{ console.log(`Server running on port ${PORT}`)});


