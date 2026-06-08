import { Activity, Hostel, Booking } from "../models/index.js";
import { Op } from "sequelize";

export const createActivity = async (req, res) => {
  try {
    const hostel = await Hostel.findOne({ where: { ownerId: req.user.id } });
    if (!hostel) {
      return res.status(403).json({ error: "No hostel found" });
    }

    const activity = await Activity.create({
      ...req.body,
      hostelId: hostel.id,
      remainingSpots: req.body.capacity,
    });

    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getActivities = async (req, res) => {
  try {
    const { city, category, date, page = 1, limit = 20 } = req.query;
    const where = { visibility: "public" };

    if (city) {
      const hostels = await Hostel.findAll({ where: { city } });
      where.hostelId = hostels.map((h) => h.id);
    }
    if (category) where.category = category;
    if (date) where.date = date;

    const activities = await Activity.findAndCountAll({
      where,
      include: ["hostel"],
      limit: parseInt(limit),
      offset: (page - 1) * limit,
      order: [["date", "ASC"]],
    });

    res.json({
      activities: activities.rows,
      total: activities.count,
      page,
      totalPages: Math.ceil(activities.count / limit),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findByPk(req.params.id);
    if (!activity) {
      return res.status(404).json({ error: "Activity not found" });
    }

    const hostel = await Hostel.findOne({ where: { ownerId: req.user.id } });
    if (activity.hostelId !== hostel.id) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await activity.update(req.body);
    res.json(activity);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findByPk(req.params.id);
    if (!activity) {
      return res.status(404).json({ error: "Activity not found" });
    }

    const hostel = await Hostel.findOne({ where: { ownerId: req.user.id } });
    if (activity.hostelId !== hostel.id) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await activity.destroy();
    res.json({ message: "Activity deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
