import mongoose from "mongoose";

const imageSchema = new mongoose.Schema({
 galleryId: {
   type: mongoose.Schema.Types.ObjectId,
   ref: "Gallery"
 },
 imageUrl: String,
 uploadedBy: {
   type: mongoose.Schema.Types.ObjectId,
   ref: "User"
 }
}, { timestamps: true });

const imageModel= mongoose.model('Image',imageSchema)

export default imageModel;