import { body, validationResult } from "express-validator";

/* VALIDATE PERMISSION */
export const validatePermission = [
  body("permissionType")
    .notEmpty()
    .withMessage("Permission is required2")
    .isIn(["VIEW", "EDIT"])
    .withMessage("Permission must be VIEW or EDIT"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map(err => err.msg) // only messages
      });
    }

    next();
  }
];