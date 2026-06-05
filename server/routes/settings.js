import express from "express";
import { getSettings, updateSettings } from "../controllers/settingsController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const Router = express.Router();

Router.get("/", authMiddleware, getSettings);
Router.put("/", authMiddleware, updateSettings);

export default Router;
