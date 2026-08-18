import express from "express";
import {
  getAIResponse,
  generateQuestions,
  evaluateAnswer,
  generateInterviewReport,
  getAIAssistant,
} from "../controllers/ai.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/chat", authenticate, getAIResponse);
router.post("/generate-questions", authenticate, generateQuestions);
router.post("/evaluate-answer", authenticate, evaluateAnswer);
router.post("/generate-report", authenticate, generateInterviewReport);
router.post("/assistant", authenticate, getAIAssistant);

export default router;
