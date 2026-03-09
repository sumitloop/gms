import { body, param, validationResult } from "express-validator";

/* COMMON VALIDATION RESULT HANDLER */
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const messages = errors.array().map(err => err.msg);

    return res.status(400).json({
      success: false,
      errors: messages
    });
  }

  next();
};


/* CREATE GALLERY VALIDATION */
export const validateCreateGallery = [
  body("title")
    .notEmpty()
    .withMessage("Gallery title is required")
    .isLength({ min: 3 })
    .withMessage("Gallery title must be at least 3 characters"),

  body("description")
    .optional()
    .isLength({ max: 200 })
    .withMessage("Description cannot exceed 200 characters"),

  handleValidation
];


/* UPDATE GALLERY VALIDATION */
/*
export const validateUpdateGallery = [
  param("galleryId")
    .notEmpty()
    .withMessage("Gallery ID is required")
    .isMongoId()
    .withMessage("Invalid gallery ID"),

  body("title")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Title must be at least 3 characters"),

  body("description")
    .optional()
    .isLength({ max: 200 })
    .withMessage("Description cannot exceed 200 characters"),

  handleValidation
];
*/

/* GALLERY ID PARAM VALIDATION */
export const validateGalleryId = [
  param("galleryId")
    .notEmpty()
    .withMessage("Gallery ID is required")
    .isMongoId()
    .withMessage("Invalid gallery ID"),

  handleValidation
];