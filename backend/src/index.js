import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';

const app = express();
const PORT = 3001;

const db = new Database('school.db');

app.use(cors());
app.use(express.json());

db.exec(`
  CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    grade INTEGER,
    teacherName TEXT,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    gender TEXT,
    birthDate TEXT,
    classId INTEGER,
    phone TEXT,
    address TEXT,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (classId) REFERENCES classes(id)
  );

  CREATE TABLE IF NOT EXISTS grades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    studentId INTEGER NOT NULL,
    subject TEXT NOT NULL,
    score INTEGER,
    semester TEXT,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (studentId) REFERENCES students(id)
  );
`);

const classStmt = db.prepare('SELECT * FROM classes ORDER BY id DESC');
const classInsert = db.prepare('INSERT INTO classes (name, grade, teacherName) VALUES (?, ?, ?)');
const classUpdate = db.prepare('UPDATE classes SET name = ?, grade = ?, teacherName = ? WHERE id = ?');
const classDelete = db.prepare('DELETE FROM classes WHERE id = ?');

const studentList = db.prepare('SELECT s.*, c.name as className FROM students s LEFT JOIN classes c ON s.classId = c.id ORDER BY s.id DESC');
const studentGet = db.prepare('SELECT s.*, c.name as className FROM students s LEFT JOIN classes c ON s.classId = c.id WHERE s.id = ?');
const studentInsert = db.prepare('INSERT INTO students (name, gender, birthDate, classId, phone, address) VALUES (?, ?, ?, ?, ?, ?)');
const studentUpdate = db.prepare('UPDATE students SET name = ?, gender = ?, birthDate = ?, classId = ?, phone = ?, address = ? WHERE id = ?');
const studentDelete = db.prepare('DELETE FROM students WHERE id = ?');
const studentSearch = db.prepare("SELECT s.*, c.name as className FROM students s LEFT JOIN classes c ON s.classId = c.id WHERE s.name LIKE ? OR s.phone LIKE ? ORDER BY s.id DESC");

const gradeList = db.prepare('SELECT g.*, s.name as studentName, c.name as className FROM grades g LEFT JOIN students s ON g.studentId = s.id LEFT JOIN classes c ON s.classId = c.id ORDER BY g.id DESC');
const gradeInsert = db.prepare('INSERT INTO grades (studentId, subject, score, semester) VALUES (?, ?, ?, ?)');
const gradeUpdate = db.prepare('UPDATE grades SET studentId = ?, subject = ?, score = ?, semester = ? WHERE id = ?');
const gradeDelete = db.prepare('DELETE FROM grades WHERE id = ?');

app.get('/api/classes', (req, res) => {
  const classes = classStmt.all();
  res.json(classes);
});

app.post('/api/classes', (req, res) => {
  const { name, grade, teacherName } = req.body;
  const result = classInsert.run(name, grade, teacherName);
  res.json({ id: result.lastInsertRowid, name, grade, teacherName });
});

app.put('/api/classes/:id', (req, res) => {
  const { id } = req.params;
  const { name, grade, teacherName } = req.body;
  classUpdate.run(name, grade, teacherName, id);
  res.json({ id: Number(id), name, grade, teacherName });
});

app.delete('/api/classes/:id', (req, res) => {
  const { id } = req.params;
  classDelete.run(id);
  res.json({ success: true });
});

app.get('/api/students', (req, res) => {
  const { search } = req.query;
  let students;
  if (search) {
    students = studentSearch.all(`%${search}%`, `%${search}%`);
  } else {
    students = studentList.all();
  }
  res.json(students);
});

app.get('/api/students/:id', (req, res) => {
  const { id } = req.params;
  const student = studentGet.get(id);
  res.json(student);
});

app.post('/api/students', (req, res) => {
  const { name, gender, birthDate, classId, phone, address } = req.body;
  const result = studentInsert.run(name, gender, birthDate, classId, phone, address);
  res.json({ id: result.lastInsertRowid, name, gender, birthDate, classId, phone, address });
});

app.put('/api/students/:id', (req, res) => {
  const { id } = req.params;
  const { name, gender, birthDate, classId, phone, address } = req.body;
  studentUpdate.run(name, gender, birthDate, classId, phone, address, id);
  res.json({ id: Number(id), name, gender, birthDate, classId, phone, address });
});

app.delete('/api/students/:id', (req, res) => {
  const { id } = req.params;
  studentDelete.run(id);
  res.json({ success: true });
});

app.get('/api/grades', (req, res) => {
  const grades = gradeList.all();
  res.json(grades);
});

app.post('/api/grades', (req, res) => {
  const { studentId, subject, score, semester } = req.body;
  const result = gradeInsert.run(studentId, subject, score, semester);
  res.json({ id: result.lastInsertRowid, studentId, subject, score, semester });
});

app.put('/api/grades/:id', (req, res) => {
  const { id } = req.params;
  const { studentId, subject, score, semester } = req.body;
  gradeUpdate.run(studentId, subject, score, semester, id);
  res.json({ id: Number(id), studentId, subject, score, semester });
});

app.delete('/api/grades/:id', (req, res) => {
  const { id } = req.params;
  gradeDelete.run(id);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
