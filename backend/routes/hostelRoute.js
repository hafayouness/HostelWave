import express from "express";
import {
  getHostels,
  getHostelBySlug,
  getMyHostel,
  updateHostel,
  deleteHostel,
  getHostelStats,
} from "../controllers/hostelController.js";
import { authMiddleware, requireRole } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getHostels);
router.get("/:slug", getHostelBySlug);

router.get("/me/my-hostel", authMiddleware, getMyHostel);
router.put("/:id", authMiddleware, updateHostel);
router.get(
  "/stats/me",
  authMiddleware,
  requireRole(["hostel_owner"]),
  getHostelStats,
);
router.delete(
  "/:id",
  authMiddleware,
  requireRole(["super_admin"]),
  deleteHostel,
);

export default router;
