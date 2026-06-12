import express from "express";
import dotenv from "dotenv";
import { testConnection } from "./config/database.js";
import cors from "cors";
import { User, Hostel, Activity, Booking } from "./models/index.js";
import authRoutes from "./routes/authroutes.js";
import activityRoutes from "./routes/activityRoute.js";
import bookingRoute from "./routes/bookingRoute.js";
import hostelRoutes from "./routes/hostelRoute.js";

dotenv.config();

const app = express();
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "✅ API PhysicLearn - Bcrypt dans Controller",
  });
});
app.use("/api/auth", authRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/bookings", bookingRoute);
app.use("/api/hostels", hostelRoutes);
const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  await testConnection();
  console.log(`🚀 Serveur démarré sur ${PORT}`);
});
