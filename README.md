<div align="center">

# 🚀 fastPrep
### *The Ultimate Full-Stack CS Preparation Platform*

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://sqlite.org)


**A centralized hub for DSA, Interview Prep, and Company-Specific Questions.**  
*Master algorithms, ace interviews, and land your dream job!*

[Features](#-features) • [Installation](#-installation--setup-windows) • [Database Info](#-database-setup-sqlite) • [API](#-api-example)

</div>

---

## ✨ Features
- 🎯 **DSA Tracker** – 150+ curated problems to master DSA.
- 📈 **Real-time Progress** – Visualize your preparation journey.
- 🏢 **Company-wise Insights** – Questions for Google, Amazon, Meta, and more.
- 🔍 **Advanced Filtering** – Search by tags, difficulty, or company.
- 📱 **Clean UI/UX** – Minimalist interface powered by Tailwind CSS.

---

## 🛠️ Tech Stack


| Component | Technology |
| :-------- | :--------- |
| **Frontend** | React, Tailwind CSS |
| **Backend** | Node.js, Express.js |
| **Database** | SQLite (Zero-Configuration) |
| **Auth** | JWT (JSON Web Tokens) |

---

## 🗄️ Database Setup (SQLite)
**Note for Users:** You do **NOT** need to install SQLite on your system. 

- SQLite is a file-based database. It runs entirely through the project's `npm` dependencies.
- The database file will be automatically generated as soon as you run the seeding scripts.
- **Optional:** If you want to manually browse the tables, you can use the [SQLite Viewer](https://visualstudio.com) extension inside VS Code.

---

## 📦 Installation & Setup (Windows)

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/resh12u/FastPrep
cd fastPrep
```

---
### 2️⃣ Configure Backend
```bash
cd backend
npm install
node server.js
```
Note: Backend will be live at: http://localhost:5000
---
---
### 3️⃣ Initialize Database (Crucial)
**Populate your environment with 150+ DSA questions and company mappings:**
```bash
node seed.js
node seedCompanies.js
node seedCompanyQuestions.js
```
---
### 4️⃣ Launch Frontend
```bash
cd ../frontend
npm install
npm run dev
```
Note: Frontend will be live at: http://localhost:5173


---
### 📡 API Example
**Fetch all questions:**

**GET /api/questions**
```json
{
  "status": "success",
  "data": [
    { "id": 1, "title": "Two Sum", "difficulty": "Easy" }
  ]
}
```

---
---
### ⚠️ Troubleshooting
|Problem  |	Solution |
|:--------|:-------- |
|**No data**  | 	Run seed files|
|**Backend not starting** |	Run npm install|
|**Port issue**	| Change port in server.js|
|**Node not found** |	Install Node.js|
---
### 👨‍💻 Author

Rishav  
Full-Stack Developer 🚀
