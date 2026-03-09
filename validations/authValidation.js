import { body, validationResult } from "express-validator";

/* SIGNUP VALIDATION */
export const validateSignup = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),

  body("role")
    // .optional()
    .notEmpty()
    .isIn(["USER", "SUPER_ADMIN"])
    .withMessage("Invalid role"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
     const errorMessages = errors.array().map(err => err.msg);

      return res.status(400).json({
        success: false,
        errors: errorMessages
      });
    }

    next();
  }
];


/* LOGIN VALIDATION */
export const validateLogin = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),

  body("password")
    .notEmpty()
    .withMessage("Password is required"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map(err => err.msg);

      return res.status(400).json({
        success: false,
        errors: errorMessages
      });
    }

    next();
  }
];