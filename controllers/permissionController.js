import permissionModel from "../models/permissionModel.js";
import userModel from "../models/userModel.js";
import galleryModel from "../models/galleryModel.js";

/* ---------------- ASSIGN PERMISSION ---------------- */


export const getPermission = async (req,res)=>{

    try{

        const data = await permissionModel.find().populate("userId").populate("galleryId");

        res.status(200).json({
            success: true,
            message: "Permission fetched successfully",
            data : data
        }) 

    }catch(error){
       res.status(500).json({
        success:false,
        message:"Internal server error"
       })
    }
}



export const assignPermission = async (req, res) => {

 try {

  const { userId, permissionType } = req.body;
  const galleryId = req.params.galleryId;

  if (!userId || !permissionType) {
   return res.status(400).json({
    success: false,
    message: "UserId and permissionType are required"
   });
  }

  if (!["VIEW", "EDIT"].includes(permissionType)) {
   return res.status(400).json({
    success: false,
    message: "Permission must be VIEW or EDIT"
   });
  }

  const user = await userModel.findById(userId);

  if (!user) {
   return res.status(404).json({
    success: false,
    message: "User not found"
   });
  }

  const gallery = await galleryModel.findById(galleryId);

  if (!gallery) {
   return res.status(404).json({
    success: false,
    message: "Gallery not found"
   });
  }

  const existingPermission = await permissionModel.findOne({
   userId,
   galleryId
  });

  if (existingPermission) {
   return res.status(400).json({
    success: false,
    message: "Permission already assigned"
   });
  }

  const permission = await permissionModel.create({
   userId,
   galleryId,
   permissionType
  });

  res.status(201).json({
   success: true,
   message: "Permission assigned",
   permission
  });

 } catch (error) {

  res.status(500).json({
   success: false,
   message: "Internal server error"
  });

 }

};