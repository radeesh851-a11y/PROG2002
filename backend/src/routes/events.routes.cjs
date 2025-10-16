// CommonJS version for cPanel Passenger

const express = require("express");
const { body, param } = require("express-validator");
const { runValidation } = require("../utils/validate.cjs");
const ctrl = require("../controllers/events.controller.cjs");

const router = express.Router();

// GET /api/events - list all events
router.get("/", ctrl.list);

// GET /api/events/:id - get single event
router.get(
  "/:id",
  [param("id").isInt({ gt: 0 }).withMessage("Invalid event id")],
  runValidation,
  ctrl.getOne
);

// POST /api/events - create new event
router.post(
  "/",
  [
    body("category_id").isInt({ gt: 0 }),
    body("title").isString().isLength({ min: 3 }),
    body("date")
      .isISO8601()
      .withMessage("date must be ISO8601 (YYYY-MM-DD or full datetime)"),
    body("status")
      .optional()
      .isIn(["Active", "Past", "Suspended"]),
  ],
  runValidation,
  ctrl.create
);

// PUT /api/events/:id - update event
router.put(
  "/:id",
  [
    param("id").isInt({ gt: 0 }),
    body("date").optional().isISO8601(),
    body("status")
      .optional()
      .isIn(["Active", "Past", "Suspended"]),
  ],
  runValidation,
  ctrl.update
);

// DELETE /api/events/:id - delete event
router.delete(
  "/:id",
  [param("id").isInt({ gt: 0 })],
  runValidation,
  ctrl.remove
);

module.exports = router;
