import multer from "multer";

/* ---------------- STORAGE CONFIG ---------------- */

const storage = multer.diskStorage({
 destination: function (req, file, cb) {
  cb(null, "uploads/");
 },

 filename: function (req, file, cb) {
  const uniqueName = Date.now() + "-" + file.originalname;
  cb(null, uniqueName);
 }
});


/* ---------------- FILE FILTER ---------------- */

const fileFilter = (req, file, cb) => {

 if (file.mimetype.startsWith("image")) {
  cb(null, true);
 } else {
  cb(new Error("Only image files are allowed"), false);
 }

};


/* ---------------- MULTER SETUP ---------------- */

const upload = multer({
 storage,
 fileFilter
});

export default upload;