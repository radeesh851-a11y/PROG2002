// CommonJS version for cPanel Passenger
const { validationResult } = require("express-validator");

function runValidation(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const first = errors.array()[0];
    return res
      .status(400)
      .json({
        error: true,
        message: first.msg,
        details: errors.array(),
      });
  }

  next();
}

module.exports = { runValidation };