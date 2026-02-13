const express = require('express');
const { borrowBook, returnBook, getHistory, getActiveBorrows } = require('../controllers/borrowController');
const { verifyToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

router.post('/borrow', verifyToken, borrowBook);
router.post('/return', verifyToken, returnBook);
router.get('/history', verifyToken, getHistory);
router.get('/active', verifyToken, isAdmin, getActiveBorrows);

module.exports = router;
