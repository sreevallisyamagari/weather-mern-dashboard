# 🌦️ MERN Weather Dashboard

## 📌 Overview

This is a full-stack Weather Dashboard built using the MERN stack (MongoDB, Express, React, Node.js).
Users can search for any city and view real-time weather data. The application also stores the last 5 searched cities in MongoDB.

---

## 🚀 Features

* 🔍 Search weather by city name
* 🌡️ Displays temperature, condition, humidity, wind speed
* 🌤️ Weather icons included
* 🕘 Stores last 5 searched cities (MongoDB)
* 🔁 Click history to reload weather data
* ⚠️ Proper error handling (invalid city, empty input, API errors)
* 🎨 Clean and responsive UI with toggle-based history

---

## 🛠️ Tech Stack

* **Frontend:** React
* **Backend:** Node.js, Express
* **Database:** MongoDB
* **API:** OpenWeatherMap

---

## 📁 Project Structure

weather-dashboard/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── middleware/
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── public/
│   
│
└── README.md

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

git clone <your-repo-link>
cd weather-dashboard

---

### 2️⃣ Install dependencies

Backend:
cd backend
npm install

Frontend:
cd ../frontend
npm install

---

### 3️⃣ Create `.env` file (inside backend)

PORT=5000
MONGO_URI=your_mongodb_connection
WEATHER_API_KEY=your_api_key

---

### 4️⃣ Run the application

From root folder:
npm start

OR run separately:

Backend:
cd backend
npm run dev

Frontend:
cd frontend
npm start

---

## 🌐 API Used

* OpenWeatherMap API

---

## 📸 Screenshots

![App Screenshot](./screenshot.png)

---

## 💡 Key Highlights

* Modular backend architecture (controllers, services, routes)
* Clean UI with improved user experience
* Efficient storage of only last 5 search records
* Proper error handling and validation

---

## 👩‍💻 Author

Sreevalli Syamagari
