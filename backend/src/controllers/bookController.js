const prisma = require('../config/prisma');

const getAllBooks = async (req, res) => {
    try {
        const { status } = req.query;
        const where = status ? { status } : {};

        const books = await prisma.book.findMany({ where });
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBookById = async (req, res) => {
    try {
        const book = await prisma.book.findUnique({ where: { book_id: parseInt(req.params.id) } });
        if (!book) return res.status(404).json({ message: 'Book not found' });
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createBook = async (req, res) => {
    try {
        const { title, author, status } = req.body;
        const book = await prisma.book.create({
            data: { title, author, status: status || 'available' }
        });
        res.status(201).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateBook = async (req, res) => {
    try {
        const { title, author, status } = req.body;
        const book = await prisma.book.update({
            where: { book_id: parseInt(req.params.id) },
            data: { title, author, status }
        });
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteBook = async (req, res) => {
    try {
        await prisma.book.delete({ where: { book_id: parseInt(req.params.id) } });
        res.json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };
