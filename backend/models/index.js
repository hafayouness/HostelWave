import User from "./User.js";
import Hostel from "./Hostel.js";
import Activity from "./Activity.js";
import Booking from "./Booking.js";

User.hasOne(Hostel, {
  foreignKey: "ownerId",
  as: "hostel",
});

Hostel.belongsTo(User, {
  foreignKey: "ownerId",
  as: "owner",
});

Hostel.hasMany(Activity, {
  foreignKey: "hostelId",
  as: "activities",
});

Activity.belongsTo(Hostel, {
  foreignKey: "hostelId",
  as: "hostel",
});

Activity.hasMany(Booking, {
  foreignKey: "activityId",
  as: "bookings",
});

Booking.belongsTo(Activity, {
  foreignKey: "activityId",
  as: "activity",
});

Booking.belongsTo(Hostel, {
  foreignKey: "guestHostelId",
  as: "guestHostel",
});

export { User, Hostel, Activity, Booking };
