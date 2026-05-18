import User from "./User.js";
import Hostel from "./Hostel.js";
import Activity from "./Activity.js";
import Booking from "./Booking.js";

// Relations
User.hasOne(Hostel, { foreignKey: "ownerId", as: "hostel" });
Hostel.belongsTo(User, { foreignKey: "ownerId", as: "owner" });

Hostel.hasMany(Activity, { foreignKey: "hostelId" });
Activity.belongsTo(Hostel, { foreignKey: "hostelId" });

Activity.hasMany(Booking, { foreignKey: "activityId" });
Booking.belongsTo(Activity, { foreignKey: "activityId" });

Booking.belongsTo(Hostel, { foreignKey: "guestHostelId", as: "guestHostel" });

export { User, Hostel, Activity, Booking };
