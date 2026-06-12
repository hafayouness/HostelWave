import { Hostel, User, Activity } from "../models/index.js";
import { Op } from "sequelize";

// NOTE: La création d'hostel se fait dans authController.register()
// Quand un utilisateur s'inscrit avec role="hostel_owner"

// READ - Récupérer tous les hostels
export const getHostels = async (req, res) => {
  try {
    const { city, search, page = 1, limit = 20 } = req.query;
    const where = {};

    if (city) {
      where.city = {
        [Op.iLike]: `%${city}%`,
      };
    }

    if (search) {
      where.name = {
        [Op.iLike]: `%${search}%`,
      };
    }

    const hostels = await Hostel.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: "owner",
          attributes: ["id", "fullName", "email"],
        },
      ],
      limit: parseInt(limit),
      offset: (page - 1) * limit,
      order: [["name", "ASC"]],
    });

    res.json({
      hostels: hostels.rows,
      total: hostels.count,
      page,
      totalPages: Math.ceil(hostels.count / limit),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error.message,
      stack: error.stack,
    });
  }
};

// READ - Récupérer un hostel par slug
export const getHostelBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const hostel = await Hostel.findOne({
      where: { slug },
      include: [
        {
          model: User,
          as: "owner",
          attributes: ["id", "fullName", "email"],
        },
        {
          model: Activity,
          where: { visibility: "public" },
          required: false,
          limit: 10,
          order: [["date", "ASC"]],
        },
      ],
    });

    if (!hostel) {
      return res.status(404).json({ error: "Hostel not found" });
    }

    res.json(hostel);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ - Récupérer l'hostel de l'utilisateur connecté
export const getMyHostel = async (req, res) => {
  try {
    const hostel = await Hostel.findOne({
      where: { ownerId: req.user.id },
      include: [
        {
          model: Activity,
          order: [["date", "ASC"]],
        },
      ],
    });

    if (!hostel) {
      return res.status(404).json({ error: "No hostel found for this user" });
    }

    res.json(hostel);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE - Mettre à jour un hostel
export const updateHostel = async (req, res) => {
  try {
    const { id } = req.params;

    const hostel = await Hostel.findByPk(id);

    if (!hostel) {
      return res.status(404).json({ error: "Hostel not found" });
    }

    // Vérifier que l'utilisateur est le propriétaire
    if (hostel.ownerId !== req.user.id && req.user.role !== "super_admin") {
      return res.status(403).json({ error: "Unauthorized" });
    }

    // Mettre à jour le slug si le nom change
    if (req.body.name && req.body.name !== hostel.name) {
      let newSlug = req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      let slugExists = await Hostel.findOne({
        where: {
          slug: newSlug,
          id: { [Op.ne]: id },
        },
      });
      let counter = 1;
      while (slugExists) {
        newSlug = `${req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${counter}`;
        slugExists = await Hostel.findOne({
          where: {
            slug: newSlug,
            id: { [Op.ne]: id },
          },
        });
        counter++;
      }
      req.body.slug = newSlug;
    }

    await hostel.update(req.body);
    res.json(hostel);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE - Supprimer un hostel (admin seulement)
export const deleteHostel = async (req, res) => {
  try {
    const { id } = req.params;

    const hostel = await Hostel.findByPk(id);

    if (!hostel) {
      return res.status(404).json({ error: "Hostel not found" });
    }

    // Seul un super_admin peut supprimer un hostel
    if (req.user.role !== "super_admin") {
      return res
        .status(403)
        .json({ error: "Unauthorized. Only super admin can delete hostels" });
    }

    await hostel.destroy();
    res.json({ message: "Hostel deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// STATS - Statistiques de l'hostel
export const getHostelStats = async (req, res) => {
  try {
    const hostel = await Hostel.findOne({
      where: { ownerId: req.user.id },
      include: ["activities"],
    });

    if (!hostel) {
      return res.status(404).json({ error: "Hostel not found" });
    }

    const activities = hostel.activities;
    const totalActivities = activities.length;
    const totalCapacity = activities.reduce((sum, a) => sum + a.capacity, 0);
    const totalRemainingSpots = activities.reduce(
      (sum, a) => sum + a.remainingSpots,
      0,
    );
    const totalBooked = totalCapacity - totalRemainingSpots;
    const occupancyRate =
      totalCapacity > 0 ? (totalBooked / totalCapacity) * 100 : 0;

    // Statistiques par catégorie
    const statsByCategory = activities.reduce((acc, activity) => {
      if (!acc[activity.category]) {
        acc[activity.category] = {
          total: 0,
          booked: 0,
        };
      }
      acc[activity.category].total += activity.capacity;
      acc[activity.category].booked +=
        activity.capacity - activity.remainingSpots;
      return acc;
    }, {});

    res.json({
      hostelId: hostel.id,
      hostelName: hostel.name,
      totalActivities,
      totalCapacity,
      totalBooked,
      totalRemainingSpots,
      occupancyRate: Math.round(occupancyRate * 100) / 100,
      statsByCategory,
      recentActivities: activities.slice(0, 5),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
