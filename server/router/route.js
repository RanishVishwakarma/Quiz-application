import { Router } from "express";
const router = Router();

/** import controllers */
import {
  adminLogin,
  getQuestions,
  createQuestions,
  deleteQuestion,
  dropQuestions,
  getResult,
  storeResult,
  dropResult,
} from "../controllers/controller.js";

/* ===========================
   ADMIN ROUTES
=========================== */
router.post("/admin/login", adminLogin);

/* ===========================
   QUESTIONS ROUTES
=========================== */

/** USER: fetch questions */
router.get("/questions", getQuestions);

/** ADMIN: create questions */
router.post("/questions", createQuestions);

/** ADMIN: delete single question */
router.delete("/questions/:id", deleteQuestion);

/** ADMIN: delete all questions */
router.delete("/questions", dropQuestions);

/* ===========================
   RESULT ROUTES
=========================== */
router
  .route("/result")
  .get(getResult)
  .post(storeResult)
  .delete(dropResult);

export default router;
