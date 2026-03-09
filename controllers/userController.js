import userModel from "../models/userModel.js";

/* ---------------- GET ALL USERS ---------------- */

export const getAllUsers = async (req, res) => {
 try {

  const users = await userModel.find().select("-password");

  res.json({
   success: true,
   users
  });

 } catch (error) {

  res.status(500).json({
   success: false,
   message: "Server error"
  });

 }
};



/* ---------------- GET USER BY ID ---------------- */

export const getUserById = async (req, res) => {

 try {

  const user = await userModel
   .findById(req.params.id)
   .select("-password");

  if (!user) {
   return res.status(404).json({
    success: false,
    message: "User not found"
   });
  }

  res.json({
   success: true,
   user
  });

 } catch (error) {

  res.status(500).json({
   success: false,
   message: "Server error"
  });

 }
};

/*


export const updateUser = async (req, res) => {

 try {

  const { email, role } = req.body;

  const user = await userModel.findById(req.params.id);

  if (!user) {
   return res.status(404).json({
    success: false,
    message: "User not found"
   });
  }

  if (email) user.email = email;
  if (role) user.role = role;

  await user.save();

  res.json({
   success: true,
   message: "User updated",
   user
  });

 } catch (error) {

  res.status(500).json({
   success: false,
   message: "Server error"
  });

 }
};




export const deleteUser = async (req, res) => {

 try {

  const user = await userModel.findById(req.params.id);

  if (!user) {
   return res.status(404).json({
    success: false,
    message: "User not found"
   });
  }

  if (user.role === "SUPER_ADMIN") {
   return res.status(400).json({
    success: false,
    message: "SUPER_ADMIN cannot be deleted"
   });
  }

  await user.deleteOne();

  res.json({
   success: true,
   message: "User deleted"
  });

 } catch (error) {

  res.status(500).json({
   success: false,
   message: "Server error"
  });

 }
};
*/