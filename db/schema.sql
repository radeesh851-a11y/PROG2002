-- SCHEMA: events, categories, registrations
CREATE TABLE IF NOT EXISTS event_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  date DATETIME NOT NULL,
  venue VARCHAR(200),
  latitude DECIMAL(9,6) NULL,
  longitude DECIMAL(9,6) NULL,
  status ENUM('Active','Past','Suspended') NOT NULL DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_events_category
    FOREIGN KEY (category_id) REFERENCES event_categories(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS registrations (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(200) NOT NULL,
  phone VARCHAR(50),
  num_tickets INT NOT NULL CHECK (num_tickets > 0),
  date_registered DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_regs_event
    FOREIGN KEY (event_id) REFERENCES events(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  INDEX idx_regs_event_date (event_id, date_registered DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Helper view: events with registration counts (handy for admin list)
CREATE OR REPLACE VIEW v_events_with_counts AS
SELECT e.*, IFNULL(r.cnt, 0) AS registration_count
FROM events e
LEFT JOIN (SELECT event_id, COUNT(*) cnt FROM registrations GROUP BY event_id) r
  ON e.id = r.event_id;