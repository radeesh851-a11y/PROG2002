// CommonJS version for cPanel Passenger

const svc = require("../services/events.service.cjs");

// List all events
async function list(req, res) {
  const data = await svc.listEvents();
  res.json(data);
}

// Get a single event with registrations
async function getOne(req, res) {
  const { id } = req.params;
  const data = await svc.getEventWithRegistrations(id);
  if (!data) {
    return res
      .status(404)
      .json({ error: true, message: "Event not found" });
  }
  res.json(data);
}

// Create a new event
async function create(req, res) {
  const event = await svc.createEvent(req.body);
  res.status(201).json(event);
}

// Update existing event
async function update(req, res) {
  const { id } = req.params;
  const data = await svc.updateEvent(id, req.body);
  if (!data) {
    return res
      .status(404)
      .json({ error: true, message: "Event not found" });
  }
  res.json(data);
}

// Delete an event
async function remove(req, res) {
  const { id } = req.params;
  const ok = await svc.deleteEvent(id);
  if (!ok) {
    return res
      .status(404)
      .json({ error: true, message: "Event not found" });
  }
  res.status(204).send();
}

module.exports = {
  list,
  getOne,
  create,
  update,
  remove,
};
