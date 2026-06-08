import express from "express";
import {
  createActivity,
  getActivities,
  updateActivity,
  deleteActivity,
} from "../controllers/activityController.js";
import { authMiddleware, requireRole } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getActivities);
router.post("/", authMiddleware, requireRole(["hostel_owner"]), createActivity);
router.put(
  "/:id",
  authMiddleware,
  requireRole(["hostel_owner"]),
  updateActivity,
);
router.delete(
  "/:id",
  authMiddleware,
  requireRole(["hostel_owner"]),
  deleteActivity,
);

export default router;
