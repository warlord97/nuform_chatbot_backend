import express from "express";
import { getSuggestions } from "../controllers/suggestion.controller.js";

const router = express.Router();

// ==========================
// Get Chat Suggestions
// ==========================
router.get("/", getSuggestions);

export default router;