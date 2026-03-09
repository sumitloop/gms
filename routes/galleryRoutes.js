import express from "express";

import {
  createGallery,
  getAllGalleries,
  getGalleryById,
  getGalleriesByUser
} from "../controllers/galleryController.js";

import { getPermission,assignPermission } from "../controllers/permissionController.js";
import { validateCreateGallery, validateGalleryId } from "../validations/galleryValidation.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { isSuperAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

/* CREATE GALLERY */
router.post(
  "/",
  verifyToken,
  isSuperAdmin,validateCreateGallery,
  createGallery
);

/* Get All permissions */

router.get(
  "/permission",
  verifyToken,
  isSuperAdmin,
  getPermission
);

/* Get  Galleries by User */

router.get(
  "/galleries-by-user",
  verifyToken,
  getGalleriesByUser
);


/* GET ALL GALLERIES */
router.get(
  "/",
  verifyToken,
  getAllGalleries
);

/* GET GALLERY BY ID */
router.get(
  "/:galleryId",
  verifyToken,validateGalleryId,
  getGalleryById
);

/* ASSIGN PERMISSION */
router.post(
  "/:galleryId/permissions",
  verifyToken,
  isSuperAdmin,validateGalleryId,
  assignPermission
);


export default router;