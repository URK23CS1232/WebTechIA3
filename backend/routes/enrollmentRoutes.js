import express from "express";
import {
  enrollInCourse,
  getMyEnrollments,
} from "../controllers/enrollmentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, enrollInCourse);
router.get("/my-courses", protect, getMyEnrollments);

export default router;
