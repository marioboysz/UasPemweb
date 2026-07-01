// server.js
// Aplikasi Manajemen Tugas Kelompok
// Backend: Express.js | Database: file JSON sederhana (data/tasks.json)

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, "data", "tasks.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ---------- Helper: baca & tulis "database" JSON ----------
function readTasks() {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw || "[]");
}

function writeTasks(tasks) {
  fs.writeFileSync(DB_PATH, JSON.stringify(tasks, null, 2));
}

// ---------- READ: ambil semua task ----------
app.get("/api/tasks", (req, res) => {
  const tasks = readTasks();
  res.json(tasks);
});

// ---------- READ: ambil satu task by id ----------
app.get("/api/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ message: "Task tidak ditemukan" });
  res.json(task);
});

// ---------- CREATE: tambah task baru ----------
app.post("/api/tasks", (req, res) => {
  const { title, description, assignee, status, deadline } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ message: "Judul tugas wajib diisi" });
  }

  const tasks = readTasks();
  const newTask = {
    id: tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
    title,
    description: description || "",
    assignee: assignee || "-",
    status: status || "todo",
    deadline: deadline || null,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json(newTask);
});

// ---------- UPDATE: ubah task berdasarkan id ----------
app.put("/api/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Task tidak ditemukan" });
  }

  const { title, description, assignee, status, deadline } = req.body;

  tasks[index] = {
    ...tasks[index],
    title: title ?? tasks[index].title,
    description: description ?? tasks[index].description,
    assignee: assignee ?? tasks[index].assignee,
    status: status ?? tasks[index].status,
    deadline: deadline ?? tasks[index].deadline,
  };

  writeTasks(tasks);
  res.json(tasks[index]);
});

// ---------- DELETE: hapus task berdasarkan id ----------
app.delete("/api/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Task tidak ditemukan" });
  }

  const deleted = tasks.splice(index, 1);
  writeTasks(tasks);
  res.json({ message: "Task berhasil dihapus", deleted: deleted[0] });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
