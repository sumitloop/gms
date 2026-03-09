import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import User from "../models/userModel.js";

dotenv.config();

const seedSuperAdmin = async () => {
  try {

    await mongoose.connect(process.env.MONGO_URI);

    const existingAdmin = await User.findOne({
      role: process.env.SUPER_ADMIN_ROLE
    });

    if (existingAdmin) {
      console.log("Super Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash(
      process.env.SUPER_ADMIN_PASSWORD,
      10
    );


    const superAdmin = new User({
      email: process.env.SUPER_ADMIN_EMAIL,
      password: hashedPassword,
      role: process.env.SUPER_ADMIN_ROLE,
    });

    await superAdmin.save();

    console.log("Super Admin created successfully");

    process.exit();

  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

seedSuperAdmin();