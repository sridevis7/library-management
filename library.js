const express = require("express");
const router = express.Router();
const db = require("../db");


// Add new book
router.post("/addBook", (req, res) => {
  const { title, author, quantity } = req.body;

  const sql = "INSERT INTO books (title, author, quantity) VALUES (?, ?, ?)";

  db.query(sql, [title, author, quantity], (err, result) => {
    if (err) throw err;
    res.send("Book added successfully");
  });
});


// View available books
router.get("/books", (req, res) => {
  db.query("SELECT * FROM books", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});


// Issue book
router.post("/issueBook", (req, res) => {
  const { book_id, student_id } = req.body;

  const sql = `
  INSERT INTO issued_books (book_id, student_id, issue_date, status)
  VALUES (?, ?, CURDATE(), 'issued')
  `;

  db.query(sql, [book_id, student_id], (err) => {
    if (err) throw err;
    res.send("Book issued successfully");
  });
});


// Return book
router.post("/returnBook", (req, res) => {
  const { issue_id } = req.body;

  const sql = `
  UPDATE issued_books
  SET status='returned', return_date=CURDATE()
  WHERE id=?
  `;

  db.query(sql, [issue_id], (err) => {
    if (err) throw err;
    res.send("Book returned successfully");
  });
});


// Track issued books
router.get("/issuedBooks", (req, res) => {
  const sql = `
  SELECT issued_books.id, books.title, students.name, issue_date, return_date, status
  FROM issued_books
  JOIN books ON issued_books.book_id = books.id
  JOIN students ON issued_books.student_id = students.id
  `;

  db.query(sql, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

module.exports = router;