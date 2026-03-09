import express from "express";

import {
 uploadImage,
 getGalleryImages
} from "../controllers/imageController.js";

import { verifyToken } from "../middleware/authMiddleware.js";
import { checkPermission } from "../middleware/permissionMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { validatePermission } from "../validations/permissionValidation.js";

const router = express.Router();

/* ---------------- IMAGE ROUTES ---------------- */

// Upload image (EDIT permission required)
router.post(
 "/:galleryId/images",
 verifyToken,
 checkPermission("EDIT"),
 upload.single("image"),
 uploadImage
);

// View gallery images (VIEW permission required)
router.get(
 "/:galleryId/images",
//  validatePermission,
 verifyToken,
 checkPermission("VIEW"),
 getGalleryImages
);

export default router;