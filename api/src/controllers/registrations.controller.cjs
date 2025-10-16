// CommonJS version for cPanel Passenger

const { createRegistration } = require("../services/registrations.service.cjs");

async function register(req, res) {
  const id = await createRegistration(req.body);
  res.status(201).json({ id });
}

module.exports = { register };
