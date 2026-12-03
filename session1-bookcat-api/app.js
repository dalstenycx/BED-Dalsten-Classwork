
const express = require('express');
const app = express();
const sql = require('mssql');
const dbConfig = require('./dbConfig');
const bookCopyController = require('./controllers/bookCopyController');
const bookController = require('./controllers/bookController');
const authorController = require('./controllers/authorController');
const Joi = require('joi');
const copySchema = Joi.object({
  isbn: Joi.string().length(10).required(),
  copyNo: Joi.number().integer().min(1).required()
});

app.use(express.json());


app.get('/', (req, res) => {
  res.send('Welcome to the Book Category API');
});

app.get('/categories', (req, res) => {
  res.json([
    { id: 1, name: 'Fiction' },
    { id: 2, name: 'Non-Fiction' },
    { id: 3, name: 'Biography' }
  ]);
});


app.get('/about', (req, res) => {
  res.send('Hi, I am a student at Ngee Ann Polytechnic. I am currently learning Backend Development using Node.js and Express. This is my first API project.');
});


app.get('/authors', authorController.getAllAuthors);
app.get('/authors/:id', authorController.getAuthorById);
app.post('/authors', authorController.createAuthor);

app.put('/authors/:id', authorController.updateAuthor);

app.delete('/authors/:id', authorController.deleteAuthor);

// GET all books


app.get('/books', bookController.getAllBooks);

// GET one book by ISBN

app.get('/books/:isbn', bookController.getBookByIsbn);
// POST a new book and its author, in one transaction

app.post('/books', bookController.createBook);

// GET one copy of a book
app.get('/books/:isbn/copies/:copyNo', bookCopyController.getCopy);
  // PUT: change one copy's rental rate

app.put('/books/:isbn/copies/:copyNo', bookCopyController.updateRate);


 // DELETE one copy of a book

app.delete('/books/:isbn/copies/:copyNo', bookCopyController.deleteCopy);

app.put('/books/:isbn/copies/:copyNo/rent', bookCopyController.rentCopy);

app.put('/books/:isbn/copies/:copyNo/return', bookCopyController.returnCopy);


app.listen(3000, () => {
  console.log('Listening on port 3000');
});



