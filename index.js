const express = require("express");
const app = express();

app.use(express.json()); // lets the API read JSON from request bodies

let students = []; // the in-memory "database"
let nextId = 1;    // gives each student a unique ID

// Add a new student
app.post("/students", (req, res) => {
  const { name, age, course } = req.body || {};
  if (!name) return res.status(400).json({ error: "Name is required" });

  const student = { id: nextId++, name, age, course };
  students.push(student);
  res.status(201).json(student);
});

// Get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// Get a student by ID
app.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json(student);
});

// Update student information
app.put("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: "Student not found" });

  const { name, age, course } = req.body || {};
  if (name !== undefined) student.name = name;
  if (age !== undefined) student.age = age;
  if (course !== undefined) student.course = course;
  res.json(student);
});

// Delete a student
app.delete("/students/:id", (req, res) => {
  const index = students.findIndex((s) => s.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Student not found" });

  students.splice(index, 1);
  res.status(204).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
