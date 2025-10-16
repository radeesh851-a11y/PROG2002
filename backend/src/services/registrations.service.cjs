// CommonJS version for cPanel Passenger

const { pool } = require("../config/db.cjs");

// Create a new registration
async function createRegistration(payload) {
  const { event_id, full_name, email, phone, num_tickets } = payload;

  // Verify event exists
  const [[exists]] = await pool.query("SELECT id FROM events WHERE id = ?", [
    event_id,
  ]);

  if (!exists) {
    const err = new Error("Event not found");
    err.status = 404;
    throw err;
  }

  // Insert registration record
  const [res] = await pool.query(
    `INSERT INTO registrations (event_id,full_name,email,phone,num_tickets)
     VALUES (?,?,?,?,?)`,
    [event_id, full_name, email, phone ?? null, num_tickets]
  );

  return res.insertId;
}

module.exports = { createRegistration };