import galleryModel from "../models/galleryModel.js";
import permissionModel from "../models/permissionModel.js";

/* ---------------- CREATE GALLERY ---------------- */

export const createGallery = async (req, res) => {
 try {

  const { title, description } = req.body;

  if (!title || title.trim() === "") {
   return res.status(400).json({
    success: false,
    message: "Title is required"
   });
  }

  const gallery = await galleryModel.create({
   title,
   description,
   createdBy: req.user.id
  });

  res.status(201).json({
   success: true,
   message: "Gallery created",
   gallery
  });

 } catch (error) {

  res.status(500).json({
   success: false,
   message: "Internal server error"
  });

 }
};



/* ---------------- GET ALL GALLERIES ---------------- */

export const getAllGalleries = async (req, res) => {

 try {

  const galleries = await galleryModel
   .find()
   .populate("createdBy", "email role");

  res.json({
   success: true,
   galleries
  });

 } catch (error) {

  res.status(500).json({
   success: false,
   message: "Internal server error"
  });

 }

};


/* ---------------- GET  GALLERIES By User ---------------- */

export const getGalleriesByUser = async (req, res) => {
  try {
    console.log("0");

    const userId = req.user.id;       // your token uses "id"
    const role = req.user.role;

    console.log("user id =", userId);

    // -------------------------------
    // SUPER ADMIN → return all galleries
    // -------------------------------
    if (role === "SUPER_ADMIN") {
      const galleries = await galleryModel.find();

      return res.status(200).json({
        success: true,
        data: galleries
      });
    }

    console.log("1");

    // -------------------------------
    // GET USER PERMISSIONS
    // -------------------------------
    const permissions = await permissionModel
      .find({
        userId: userId,
        permissionType: { $in: ["VIEW", "EDIT"] }
      })
      .populate("galleryId", "title description createdAt"); // OPTIONAL populate

    // If no permissions found
    if (permissions.length === 0) {
      return res.status(200).json({
        success: true,
        data: []
      });
    }

    // -------------------------------
    // MAP GALLERIES + permissionType
    // -------------------------------
    const response = permissions.map((perm) => ({
      galleryId: perm.galleryId._id,
      gallery: perm.galleryId,
      permissionType: perm.permissionType
    }));

    return res.status(200).json({
      success: true,
      data: response
    });

  } catch (error) {
    console.log("ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};


/* ---------------- GET GALLERY BY ID ---------------- */

export const getGalleryById = async (req, res) => {

 try {

  const gallery = await galleryModel
   .findById(req.params.galleryId)
   .populate("createdBy", "email role");

  if (!gallery) {
   return res.status(404).json({
    success: false,
    message: "Gallery not found"
   });
  }

  res.json({
   success: true,
   gallery
  });

 } catch (error) {

  res.status(500).json({
   success: false,
   message: "Internal server error"
  });

 }

};