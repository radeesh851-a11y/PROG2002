// CommonJS version for cPanel Passenger

const { pool } = require("../config/db.cjs");

// List all events with registration counts
async function listEvents() {
  const [rows] = await pool.query(
    "SELECT * FROM v_events_with_counts ORDER BY date ASC"
  );
  return rows;
}

// Get a single event + its registrations
async function getEventWithRegistrations(id) {
  const [[event]] = await pool.query("SELECT * FROM events WHERE id = ?", [id]);
  if (!event) return null;

  const [regs] = await pool.query(
    "SELECT * FROM registrations WHERE event_id = ? ORDER BY date_registered DESC",
    [id]
  );

  return { event, registrations: regs };
}

// Create a new event
async function createEvent(payload) {
  const {
    category_id,
    title,
    description,
    date,
    venue,
    latitude,
    longitude,
    status,
  } = payload;

  const [res] = await pool.query(
    `INSERT INTO events (category_id,title,description,date,venue,latitude,longitude,status)
     VALUES (?,?,?,?,?,?,?,?)`,
    [
      category_id,
      title,
      description ?? null,
      date,
      venue ?? null,
      latitude ?? null,
      longitude ?? null,
      status ?? "Active",
    ]
  );

  const id = res.insertId;
  const { event } = await getEventWithRegistrations(id);
  return event;
}

// Update existing event
async function updateEvent(id, payload) {
  const fields = [
    "category_id",
    "title",
    "description",
    "date",
    "venue",
    "latitude",
    "longitude",
    "status",
  ];

  const set = [];
  const values = [];

  for (const f of fields) {
    if (payload[f] !== undefined) {
      set.push(`${f} = ?`);
      values.push(payload[f]);
    }
  }

  if (!set.length) return await getEventWithRegistrations(id);

  values.push(id);
  await pool.query(`UPDATE events SET ${set.join(", ")} WHERE id = ?`, values);
  return await getEventWithRegistrations(id);
}

// Delete event (with integrity check)
async function deleteEvent(id) {
  const [[row]] = await pool.query(
    "SELECT COUNT(*) AS cnt FROM registrations WHERE event_id = ?",
    [id]
  );

  if (row.cnt > 0) {
    const err = new Error("Cannot delete event with existing registrations.");
    err.status = 409;
    throw err;
  }

  const [res] = await pool.query("DELETE FROM events WHERE id = ?", [id]);
  return res.affectedRows > 0;
}

module.exports = {
  listEvents,
  getEventWithRegistrations,
  createEvent,
  updateEvent,
  deleteEvent,
};
