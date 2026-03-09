import imageModel from "../models/imageModel.js";
import galleryModel from "../models/galleryModel.js";
import cloudinary from "../config/cloudinary.js";

/* ---------------- UPLOAD IMAGE ---------------- */

export const uploadImage = async (req, res) => {

 try {

  const galleryId = req.params.galleryId;

  const gallery = await galleryModel.findById(galleryId);

  if (!gallery) {
   return res.status(404).json({
    success: false,
    message: "Gallery not found"
   });
  }

  if (!req.file) {
   return res.status(400).json({
    success: false,
    message: "Image file is required"
   });
  }

  const result = await cloudinary.uploader.upload(req.file.path);

  const image = await imageModel.create({
   galleryId,
   imageUrl: result.secure_url,
   uploadedBy: req.user.id
  });

  res.status(201).json({
   success: true,
   message: "Image uploaded successfully",
   image
  });

 } catch (error) {

  res.status(500).json({
   success: false,
   message: "Internal server error"
  });

 }

};



/* ---------------- GET GALLERY IMAGES ---------------- */

export const getGalleryImages = async (req, res) => {

 try {

  const galleryId = req.params.galleryId;

  const gallery = await galleryModel.findById(galleryId);

  if (!gallery) {
   return res.status(404).json({
    success: false,
    message: "Gallery not found"
   });
  }

  const images = await imageModel
   .find({ galleryId })
   .populate("uploadedBy", "email role");

  res.json({
   success: true,
   images
  });

 } catch (error) {

  res.status(500).json({
   success: false,
   message: "Internal server error"
  });

 }

};