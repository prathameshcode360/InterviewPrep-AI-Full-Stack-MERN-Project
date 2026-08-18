import express from "express";
import {
  createInterview,
  getInterviews,
  getInterviewById,
  submitAnswer,
  completeInterview,
  getInterviewStats,
} from "../controllers/interview.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(authenticate);

router.post("/", createInterview);
router.get("/", getInterviews);
router.get("/stats", getInterviewStats);
router.get("/:id", getInterviewById);
router.put("/:id/answer", submitAnswer);
router.put("/:id/complete", completeInterview);

export default router;
