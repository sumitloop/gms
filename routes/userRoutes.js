import express from "express";

import {
 getAllUsers,
 getUserById,
} from "../controllers/userController.js";

import { verifyToken } from "../middleware/authMiddleware.js";
import { isSuperAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

/* ---------------- USER MANAGEMENT ROUTES ---------------- */

// Get all users
router.get(
 "/",
 verifyToken,
 isSuperAdmin,
 getAllUsers
);

// Get user by id
router.get(
 "/:id",
 verifyToken,
 isSuperAdmin,
 getUserById
);

/*
// Update user
router.put(
 "/:id",
 verifyToken,
 isSuperAdmin,
 updateUser
);

// Delete user
router.delete(
 "/:id",
 verifyToken,
 isSuperAdmin,
 deleteUser
);
*/
export default router;