
const bookModel = require('../models/bookModel');

// GET all books or search by title
async function getAllBooks(req, res) {
  const { title } = req.query;

  try {
    const books = await bookModel.getAllBooks(title);

    res.status(200).json(books);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}


 // GET one book by ISBN
async function getBookByIsbn(req, res) {
  const { isbn } = req.params;

  try {
    const book = await bookModel.getBookByIsbn(isbn);

    if (!book) {
      return res.status(404).json({ error: 'Not found' });
    }

    res.status(200).json(book);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// POST a new book
async function createBook(req, res) {
  try {
    const book = await bookModel.createBook(req.body);

    res.status(201).json(book);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}


module.exports = {
  getAllBooks,
  getBookByIsbn,
  createBook
};

