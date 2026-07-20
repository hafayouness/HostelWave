import bcrypt from "bcryptjs";
import sequelize from "../config/database.js";
import { User, Hostel, Activity, Booking } from "../models/index.js";

const seed = async () => {
  try {
    await sequelize.sync({ force: true });

    const hashedPassword = await bcrypt.hash("Password123", 10);

    // =====================
    // USERS
    // =====================
    const users = await User.bulkCreate(
      [
        {
          fullName: "Ahmed El Mansouri",
          email: "owner1@test.com",
          password: hashedPassword,
          role: "hostel_owner",
        },
        {
          fullName: "Sara Benali",
          email: "owner2@test.com",
          password: hashedPassword,
          role: "hostel_owner",
        },
        {
          fullName: "Karim El Fassi",
          email: "owner3@test.com",
          password: hashedPassword,
          role: "hostel_owner",
        },
        {
          fullName: "Fatima Zahra",
          email: "owner4@test.com",
          password: hashedPassword,
          role: "hostel_owner",
        },
        {
          fullName: "Youness Traveler",
          email: "traveler1@test.com",
          password: hashedPassword,
          role: "traveler",
        },
        {
          fullName: "John Smith",
          email: "traveler2@test.com",
          password: hashedPassword,
          role: "traveler",
        },
        {
          fullName: "Maria Lopez",
          email: "traveler3@test.com",
          password: hashedPassword,
          role: "traveler",
        },
        {
          fullName: "David Brown",
          email: "traveler4@test.com",
          password: hashedPassword,
          role: "traveler",
        },
        {
          fullName: "Ali Hassan",
          email: "traveler5@test.com",
          password: hashedPassword,
          role: "traveler",
        },
      ],
      { returning: true },
    );

    const [
      owner1,
      owner2,
      owner3,
      owner4,
      traveler1,
      traveler2,
      traveler3,
      traveler4,
      traveler5,
    ] = users;

    // =====================
    // HOSTELS
    // =====================
    const hostels = await Hostel.bulkCreate(
      [
        {
          ownerId: owner1.id,
          name: "Atlas Hostel",
          slug: "atlas-hostel",
          city: "Agadir",
          description: "Beautiful hostel near the beach",
        },
        {
          ownerId: owner2.id,
          name: "Surf Paradise",
          slug: "surf-paradise",
          city: "Taghazout",
          description: "Surf and chill vibes",
        },
        {
          ownerId: owner3.id,
          name: "Ocean Breeze",
          slug: "ocean-breeze",
          city: "Essaouira",
          description: "Relaxing ocean hostel",
        },
        {
          ownerId: owner4.id,
          name: "Desert Camp",
          slug: "desert-camp",
          city: "Merzouga",
          description: "Desert adventure experience",
        },
      ],
      { returning: true },
    );

    const [hostel1, hostel2, hostel3, hostel4] = hostels;

    // =====================
    // ACTIVITIES (FIXED ENUM + startTime)
    // =====================
    const activities = await Activity.bulkCreate(
      [
        {
          hostelId: hostel1.id,
          title: "Paradise Valley Trip",
          description: "Explore the valley",
          category: "excursion",
          date: "2026-09-01",
          startTime: "10:00",
          capacity: 20,
          remainingSpots: 20,
          price: 200,
          visibility: "public",
        },
        {
          hostelId: hostel1.id,
          title: "Agadir City Tour",
          description: "City discovery",
          category: "excursion",
          date: "2026-09-02",
          startTime: "09:00",
          capacity: 15,
          remainingSpots: 15,
          price: 120,
          visibility: "public",
        },
        {
          hostelId: hostel1.id,
          title: "Sandboarding",
          description: "Sand adventure",
          category: "hiking", // ✅ FIX
          date: "2026-09-03",
          startTime: "14:00",
          capacity: 10,
          remainingSpots: 10,
          price: 300,
          visibility: "public",
        },

        {
          hostelId: hostel2.id,
          title: "Surf Lesson",
          description: "Learn surfing",
          category: "surf",
          date: "2026-09-04",
          startTime: "08:00",
          capacity: 12,
          remainingSpots: 12,
          price: 250,
          visibility: "public",
        },
        {
          hostelId: hostel2.id,
          title: "Yoga Morning",
          description: "Beach yoga",
          category: "yoga",
          date: "2026-09-05",
          startTime: "07:00",
          capacity: 25,
          remainingSpots: 25,
          price: 100,
          visibility: "public",
        },

        {
          hostelId: hostel3.id,
          title: "Camel Ride",
          description: "Sunset camel ride",
          category: "excursion",
          date: "2026-09-06",
          startTime: "18:00",
          capacity: 18,
          remainingSpots: 18,
          price: 180,
          visibility: "public",
        },
        {
          hostelId: hostel3.id,
          title: "Cooking Class",
          description: "Moroccan food",
          category: "excursion", // ✅ FIX
          date: "2026-09-07",
          startTime: "12:00",
          capacity: 10,
          remainingSpots: 10,
          price: 220,
          visibility: "public",
        },

        {
          hostelId: hostel4.id,
          title: "Desert Safari",
          description: "4x4 desert tour",
          category: "quad",
          date: "2026-09-08",
          startTime: "16:00",
          capacity: 30,
          remainingSpots: 30,
          price: 500,
          visibility: "public",
        },
        {
          hostelId: hostel4.id,
          title: "Berber Night",
          description: "Music & dinner",
          category: "excursion", // ❌ culture -> FIX
          date: "2026-09-09",
          startTime: "20:00",
          capacity: 40,
          remainingSpots: 40,
          price: 200,
          visibility: "public",
        },

        {
          hostelId: hostel2.id,
          title: "Beach Volleyball",
          description: "Fun sport",
          category: "surf", // ❌ sport -> FIX (closest)
          date: "2026-09-10",
          startTime: "11:00",
          capacity: 16,
          remainingSpots: 16,
          price: 80,
          visibility: "public",
        },

        {
          hostelId: hostel3.id,
          title: "Boat Trip",
          description: "Ocean tour",
          category: "excursion",
          date: "2026-09-11",
          startTime: "10:00",
          capacity: 14,
          remainingSpots: 14,
          price: 260,
          visibility: "public",
        },

        {
          hostelId: hostel1.id,
          title: "Quad Biking",
          description: "Desert quad",
          category: "quad",
          date: "2026-09-12",
          startTime: "15:00",
          capacity: 10,
          remainingSpots: 10,
          price: 350,
          visibility: "public",
        },
      ],
      { returning: true },
    );

    const [
      act1,
      act2,
      act3,
      act4,
      act5,
      act6,
      act7,
      act8,
      act9,
      act10,
      act11,
      act12,
    ] = activities;

    // =====================
    // BOOKINGS
    // =====================
    await Booking.bulkCreate([
      {
        activityId: act1.id,
        guestHostelId: hostel2.id,
        travelerName: traveler1.fullName,
        phone: "+212600000001",
        email: traveler1.email,
        guests: 2,
        userId: traveler1.id,
        status: "confirmed",
      },
      {
        activityId: act2.id,
        guestHostelId: hostel1.id,
        travelerName: traveler2.fullName,
        phone: "+212600000002",
        email: traveler2.email,
        guests: 1,
        userId: traveler2.id,
        status: "pending",
      },
      {
        activityId: act3.id,
        guestHostelId: hostel3.id,
        travelerName: traveler3.fullName,
        phone: "+212600000003",
        email: traveler3.email,
        guests: 3,
        userId: traveler3.id,
        status: "confirmed",
      },
      {
        activityId: act4.id,
        guestHostelId: hostel4.id,
        travelerName: traveler4.fullName,
        phone: "+212600000004",
        email: traveler4.email,
        guests: 2,
        userId: traveler4.id,
        status: "confirmed",
      },
      {
        activityId: act5.id,
        guestHostelId: hostel1.id,
        travelerName: traveler5.fullName,
        phone: "+212600000005",
        email: traveler5.email,
        guests: 4,
        userId: traveler5.id,
        status: "confirmed",
      },
    ]);

    console.log("✅ DATABASE SEEDED SUCCESSFULLY (FIXED)");
    process.exit();
  } catch (error) {
    console.error("❌ SEED ERROR:", error);
    process.exit(1);
  }
};

seed();
