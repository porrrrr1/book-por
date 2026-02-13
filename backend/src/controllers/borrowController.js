const prisma = require('../config/prisma');

const borrowBook = async (req, res) => {
    const { bookId } = req.body;
    const memberId = req.userId; // user_id from token

    try {
        // Check if book is available
        const book = await prisma.book.findUnique({ where: { book_id: bookId } });
        if (!book) return res.status(404).json({ message: 'Book not found' });
        if (book.status !== 'available') return res.status(400).json({ message: 'Book is not available' });

        // Transaction to update book status and create borrow record
        const result = await prisma.$transaction([
            prisma.borrowing.create({
                data: {
                    member_id: memberId,
                    book_id: bookId
                }
            }),
            prisma.book.update({
                where: { book_id: bookId },
                data: { status: 'borrowed' }
            })
        ]);

        res.status(201).json(result[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const returnBook = async (req, res) => {
    const { borrowId } = req.body;
    // If user is returning, we should verify it belongs to them? Or just rely on return being valid?
    // Usually user returns by selecting from their active borrows. 
    // Let's assume input is borrowId.
    // We can also let Admin return books.

    try {
        const borrowing = await prisma.borrowing.findUnique({
            where: { borrow_id: borrowId },
            include: { Book: true }
        });

        if (!borrowing) return res.status(404).json({ message: 'Borrow record not found' });
        if (borrowing.return_date) return res.status(400).json({ message: 'Book already returned' });

        // User check? If strict user-only:
        if (req.userRole !== 'admin' && borrowing.member_id !== req.userId) {
            return res.status(403).json({ message: 'Unauthorized to return this book' });
        }

        const result = await prisma.$transaction([
            prisma.borrowing.update({
                where: { borrow_id: borrowId },
                data: { return_date: new Date() }
            }),
            prisma.book.update({
                where: { book_id: borrowing.book_id },
                data: { status: 'available' }
            })
        ]);

        res.json({ message: 'Book returned successfully', borrowRecord: result[0] });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getHistory = async (req, res) => {
    const memberId = req.userId;
    const isAdminUser = req.userRole === 'admin';

    try {
        const where = isAdminUser ? {} : { member_id: memberId };
        // Potentially filter strictly by query params if Admin wants to see specific user

        const history = await prisma.borrowing.findMany({
            where,
            include: {
                Book: { select: { title: true, author: true } },
                Member: isAdminUser ? { select: { username: true, full_name: true } } : false
            },
            orderBy: { borrow_date: 'desc' }
        });

        res.json(history);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Admin List all active borrows?
const getActiveBorrows = async (req, res) => {
    try {
        const active = await prisma.borrowing.findMany({
            where: { return_date: null },
            include: {
                Book: { select: { title: true } },
                Member: { select: { username: true, full_name: true } }
            }
        });
        res.json(active);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


module.exports = { borrowBook, returnBook, getHistory, getActiveBorrows };
