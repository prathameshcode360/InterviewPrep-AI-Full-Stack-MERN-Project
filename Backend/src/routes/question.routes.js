import express from "express";
import {
  getQuestions,
  getQuestionById,
  createQuestion,
  getTopics,
  getCategories,
  getDifficulties,
} from "../controllers/question.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", getQuestions);
router.get("/topics", getTopics);
router.get("/categories", getCategories);
router.get("/difficulties", getDifficulties);
router.get("/:id", getQuestionById);
router.post("/", authenticate, createQuestion);

export default router;
