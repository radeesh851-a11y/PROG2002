# PROG2002 – Event Management System

A full-stack event management web application built with **Node.js (Express)**, **MySQL**, and **HTML/JavaScript**.  
Deployed on **Southern Cross University (SCU) cPanel** using Passenger.

---

## 🚀 Live Deployment

- **API Base URL:** [https://24415439.it.scu.edu.au/api](https://24415439.it.scu.edu.au/api)
- **Client Website:** [https://24415439.it.scu.edu.au/client/](https://24415439.it.scu.edu.au/client/)
- **Admin Panel:** [https://24415439.it.scu.edu.au/admin/](https://24415439.it.scu.edu.au/admin/)

---

## 🧩 Features

- Event listing, creation, updating, and deletion (CRUD)
- User registration for events
- RESTful API endpoints
- Input validation with `express-validator`
- Secure backend using `helmet`, `cors`, `dotenv`
- MySQL database connection pooling
- Deployed and maintained on SCU cPanel

---

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-------------|
| Backend | Node.js, Express, MySQL2, Helmet, CORS, Morgan |
| Frontend | HTML, CSS, JavaScript |
| Database | MySQL (phpMyAdmin) |
| Hosting | SCU cPanel Passenger (Node.js 18.20.8) |

---

## 📁 Project Structure

api/
├── src/
│ ├── config/db.cjs
│ ├── controllers/
│ ├── middleware/
│ ├── routes/
│ └── server.cjs
├── package.json
└── .env


Frontend:

public_html/
├── client/
└── admin/


---

## 🧠 Environment Variables

DB_HOST=localhost
DB_PORT=3306
DB_USER=lgamar11_charityuser
DB_PASSWORD=********
DB_NAME=lgamar11_charitydb
PORT=0
NODE_ENV=production


---

## 🧰 Deployment Notes

1. Upload `api` folder to `/home/lgamar11/nodeapp/api/`
2. Set **Application Root:** `/home/lgamar11/nodeapp/api`
3. Set **Startup File:** `src/server.cjs`
4. Run `npm install` in Node Environment Terminal
5. Restart app in Node.js Manager
6. Upload `client` and `admin` to `public_html/`

---

## 🧪 API Testing

| Method | Endpoint | Description |
|---------|-----------|-------------|
| GET | `/api/events` | List all events |
| GET | `/api/events/:id` | Get specific event |
| POST | `/api/events` | Create event |
| PUT | `/api/events/:id` | Update event |
| DELETE | `/api/events/:id` | Delete event |
| POST | `/api/registrations` | Create registration |

---

## 🏁 Author

**Name:** Lahiru Radeeshan
**Course:** PROG2002 – Programming Project  
**Institution:** Southern Cross University  
**Year:** 2025

---

