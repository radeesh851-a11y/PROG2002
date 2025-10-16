// CommonJS version for cPanel Passenger

const express = require("express");
const { body } = require("express-validator");
const { runValidation } = require("../utils/validate.cjs");
const ctrl = require("../controllers/registrations.controller.cjs");

const router = express.Router();

// POST /api/registrations - create a new registration
router.post(
  "/",
  [
    body("event_id").isInt({ gt: 0 }),
    body("full_name").isString().isLength({ min: 2 }),
    body("email").isEmail(),
    body("phone").optional().isString(),
    body("num_tickets").isInt({ gt: 0 }),
  ],
  runValidation,
  ctrl.register
);

module.exports = router;
