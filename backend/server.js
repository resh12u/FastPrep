const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const SECRET = "fastprep_secret_key";

const db = new sqlite3.Database("./database.db");

// Create Tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    difficulty TEXT,
    leetcode_link TEXT,
    youtube_link TEXT,
    tags TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    question_id INTEGER,
    status TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS companies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT
)`);

db.run(`CREATE TABLE IF NOT EXISTS company_questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company_id INTEGER,
  question_id INTEGER
)`);
});

// ================= AUTH =================

// Register
app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const hashed = await bcrypt.hash(password, 10);

    db.run(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashed],
      function (err) {
        if (err) {
          return res.status(400).json({ error: err.message });
        }
        res.json({ message: "User registered successfully" });
      }
    );
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Login
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
    if (!user) return res.status(400).json({ error: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: "7d" });

    res.json({
      message: "Login successful",
      token,
      userId: user.id,
    });
  });
});

// ================= QUESTIONS =================

// Get all questions
app.get("/api/questions", (req, res) => {
  db.all("SELECT * FROM questions", [], (err, rows) => {
    res.json(rows);
  });
});

// Add question (for future admin use)
app.post("/api/questions", (req, res) => {
  const { title, difficulty, leetcode_link, youtube_link, tags } = req.body;

  db.run(
    "INSERT INTO questions (title, difficulty, leetcode_link, youtube_link, tags) VALUES (?, ?, ?, ?, ?)",
    [title, difficulty, leetcode_link, youtube_link, tags],
    () => {
      res.json({ message: "Question added" });
    }
  );
});

// ================= PROGRESS =================

app.post("/api/progress", (req, res) => {
  const { user_id, question_id } = req.body;

  // Check if already exists
  db.get(
    "SELECT * FROM progress WHERE user_id=? AND question_id=?",
    [user_id, question_id],
    (err, row) => {
      if (row) {
        // If exists → remove (toggle off)
        db.run(
          "DELETE FROM progress WHERE user_id=? AND question_id=?",
          [user_id, question_id],
          () => res.json({ message: "Unmarked" })
        );
      } else {
        // If not → insert (toggle on)
        db.run(
          "INSERT INTO progress (user_id, question_id, status) VALUES (?, ?, ?)",
          [user_id, question_id, "completed"],
          () => res.json({ message: "Marked completed" })
        );
      }
    }
  );
});

// ======== Stats Api=========
app.get("/api/stats/:userId", (req, res) => {
  const userId = req.params.userId;

  db.all(
    `
    SELECT q.difficulty, COUNT(*) as count
    FROM progress p
    JOIN questions q ON p.question_id = q.id
    WHERE p.user_id = ?
    GROUP BY q.difficulty
    `,
    [userId],
    (err, rows) => {
      res.json(rows);
    }
  );
});

// ======= get all compines===//
app.get("/api/companies", (req, res) => {
  db.all(
    `
    SELECT c.id, c.name, COUNT(cq.question_id) as count
    FROM companies c
    LEFT JOIN company_questions cq ON c.id = cq.company_id
    GROUP BY c.id
    `,
    [],
    (err, rows) => {
      res.json(rows);
    }
  );
});

//======get question by compines=====//

app.get("/api/company/:id", (req, res) => {
  const id = req.params.id;

  db.all(
    `
    SELECT q.*
    FROM company_questions cq
    JOIN questions q ON cq.question_id = q.id
    WHERE cq.company_id = ?
    `,
    [id],
    (err, rows) => {
      res.json(rows);
    }
  );
});

// ================= SERVER =================

app.listen(5000, () => {
  console.log("🚀 fastPrep backend running on port 5000");
});