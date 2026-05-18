import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Activity = sequelize.define("Activity", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  hostelId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  category: {
    type: DataTypes.ENUM("surf", "yoga", "hiking", "quad", "excursion"),
    allowNull: false,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  startTime: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  remainingSpots: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  visibility: {
    type: DataTypes.ENUM("public", "hostel_only"),
    defaultValue: "public",
  },
});

export default Activity;
