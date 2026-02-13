const express = require('express');
const { getAllMembers, getMemberById } = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/members', verifyToken, isAdmin, getAllMembers);
router.get('/members/:id', verifyToken, isAdmin, getMemberById);

module.exports = router;
