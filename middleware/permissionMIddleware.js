import permissionModel from "../models/permissionModel.js";

export const checkPermission = (permissionType)=>{

 return async (req,res,next)=>{


 console.log(1)   
 console.log(req.user.role)   

 if(req.user.role !== "SUPER_ADMIN")
 {
  const permission = await permissionModel.findOne({
   userId:req.user.id,
   galleryId:req.params.galleryId
  });

  if(!permission){

   return res.status(403).json({
    success:false,
    message:"No permission for this gallery"
   })
  }

  if(permissionType === "EDIT" && permission.permissionType !== "EDIT"){
    console.log(2)

   return res.status(403).json({
    success:false,
    message:"Edit permission required "
   })

  }
  
 }

  
  next();

 }

}