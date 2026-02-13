const prisma = require('../config/prisma');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
    try {
        const { username, password, full_name, role } = req.body;

        // Check if user exists
        const existingUser = await prisma.member.findUnique({ where: { username } });
        if (existingUser) {
            return res.status(400).json({ message: 'Username already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.member.create({
            data: {
                username,
                password: hashedPassword,
                full_name,
                role: role || 'user'
            }
        });

        res.status(201).json({ message: 'User registered successfully', userId: user.member_id });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await prisma.member.findUnique({ where: { username } });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const passwordIsValid = await bcrypt.compare(password, user.password);
        if (!passwordIsValid) {
            return res.status(401).json({ message: 'Invalid Password' });
        }

        const token = jwt.sign({ id: user.member_id, role: user.role }, process.env.JWT_SECRET || 'secretkey', {
            expiresIn: 86400 // 24 hours
        });

        res.status(200).json({
            id: user.member_id,
            username: user.username,
            full_name: user.full_name,
            role: user.role,
            accessToken: token
        });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
};

const   getProfile = async (req, res) => {
    try {
        const user = await prisma.member.findUnique({
            where: { member_id: req.userId },
            select: { member_id: true, username: true, full_name: true, role: true } // Exclude password
        });
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching profile', error: error.message });
    }
};

module.exports = { register, login, getProfile };
