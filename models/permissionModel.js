import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema({
 userId: {
   type: mongoose.Schema.Types.ObjectId,
   ref: "User"
 },
 galleryId: {
   type: mongoose.Schema.Types.ObjectId,
   ref: "Gallery"
 },
 permissionType: {
   type: String,
   enum: ["VIEW", "EDIT"]
 }
});

const permissionModel = mongoose.model('Permission',permissionSchema)

export default permissionModel;