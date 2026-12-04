// Run:  npm init -y && npm install express cors && node server.js
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const FILE = path.join(__dirname, "submissions.json");

app.use(cors());           // lets your portfolio page talk to this server
app.use(express.json());

// Create the file if it doesn't exist yet
if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, "[]");

app.post("/submit", (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    const all = JSON.parse(fs.readFileSync(FILE, "utf8"));
    all.push({
      name,
      email,
      subject: subject || "",
      message,
      date: new Date().toISOString()
    });
    fs.writeFileSync(FILE, JSON.stringify(all, null, 2));
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save" });
  }
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
