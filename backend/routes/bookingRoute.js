import express from "express";
import {
  createBooking,
  getHostelBookings,
  getUserBookings,
  updateBookingStatus,
} from "../controllers/bookingController.js";
import { authMiddleware, requireRole } from "../middleware/auth.js";

const router = express.Router();

router.post("/", createBooking);
router.get("/user", authMiddleware, getUserBookings);
router.get(
  "/hostel",
  authMiddleware,
  requireRole(["hostel_owner"]),
  getHostelBookings,
);
router.patch(
  "/:id/status",
  authMiddleware,
  requireRole(["hostel_owner"]),
  updateBookingStatus,
);

export default router;
