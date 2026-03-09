import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema({
 title: {
   type: String,
   required: true
 },
 description: String,
 createdBy: {
   type: mongoose.Schema.Types.ObjectId,
   ref: "User"
 }
}, { timestamps: true });

const galleryModel = mongoose.model('Gallery',gallerySchema)

export default galleryModel;