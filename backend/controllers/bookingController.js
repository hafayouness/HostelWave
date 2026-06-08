import { Booking, Activity, Hostel } from "../models/index.js";
import sequelize from "../config/database.js";

export const createBooking = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { activityId, travelerName, phone, email, guests, guestHostelId } =
      req.body;

    const activity = await Activity.findByPk(activityId, { transaction });
    if (!activity) {
      await transaction.rollback();
      return res.status(404).json({ error: "Activity not found" });
    }

    if (activity.remainingSpots < guests) {
      await transaction.rollback();
      return res.status(400).json({ error: "Not enough spots available" });
    }

    const booking = await Booking.create(
      {
        activityId,
        travelerName,
        phone,
        email,
        guests,
        guestHostelId,
        userId: req.user?.id || null,
        status: "confirmed",
      },
      { transaction },
    );

    await activity.update(
      {
        remainingSpots: activity.remainingSpots - guests,
      },
      { transaction },
    );

    await transaction.commit();
    res.status(201).json(booking);
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({ error: error.message });
  }
};

export const getHostelBookings = async (req, res) => {
  try {
    const hostel = await Hostel.findOne({ where: { ownerId: req.user.id } });
    if (!hostel) {
      return res.status(403).json({ error: "No hostel found" });
    }

    const activities = await Activity.findAll({
      where: { hostelId: hostel.id },
      include: [
        {
          model: Booking,
          include: ["guestHostel"],
        },
      ],
    });

    const bookings = activities.flatMap((a) => a.Bookings);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { email: req.user.email },
      include: [
        {
          model: Activity,
          include: ["hostel"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    const activity = await Activity.findByPk(booking.activityId);
    const hostel = await Hostel.findOne({ where: { ownerId: req.user.id } });

    if (activity.hostelId !== hostel.id) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await booking.update({ status: req.body.status });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
