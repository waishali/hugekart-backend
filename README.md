# HugeKart Backend 🛒

HugeKart Backend is a Node.js + Express.js based REST API for an e-commerce application. It handles product management, user operations, and database connectivity using MongoDB.

---

## 🚀 Tech Stack

* **Node.js** – JavaScript runtime
* **Express.js** – Backend framework
* **MongoDB** – NoSQL database
* **Mongoose** – ODM for MongoDB

---

## 📁 Project Structure

```
hugekart-backend/
│
├── backend/
│   ├── models/        # Mongoose schemas (Product, User etc.)
│   ├── routes/        # API routes
│   ├── controllers/  # Business logic
│   ├── config/        # DB connection
│   ├── server.js      # Entry point
│
├── frontend/          # Frontend files (HTML/CSS/JS)
├── simple-ecommerce/  # Practice / demo project
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/waishali/hugekart-backend.git
cd hugekart-backend/backend
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Setup Environment Variables

Create a `.env` file inside `backend/` folder:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 4️⃣ Run the server

```bash
npm start
```

Server will start at:
👉 `http://localhost:5000`

---

## 📌 Features

* Product API (CRUD)
* MongoDB connection using Mongoose
* RESTful API architecture
* Modular folder structure

---

## 🎯 Future Enhancements

* User Authentication (JWT)
* Cart & Order APIs
* Admin Dashboard
* Payment Gateway Integration

---

## 👨‍🎓 Academic Use

This project is suitable for:

* B.Tech / BCA / MCA students
* Backend mini project
* MERN stack learning
* Viva & practical exams

---

## 👤 Author

**Waish Ali**

GitHub: [https://github.com/waishali](https://github.com/waishali)

---
Add professional README for HugeKart Backend


⭐ If you like this project, give it a star!
