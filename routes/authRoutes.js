import express from "express";
import { signup, login } from "../controllers/authController.js";
import { validateLogin,validateSignup } from "../validations/authValidation.js";

const router = express.Router();

/* ---------------- AUTH ROUTES ---------------- */

// User Signup
router.post("/signup",validateSignup, signup);

// User Login
router.post("/login",validateLogin, login);

export default router;