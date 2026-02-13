const prisma = require('../config/prisma');

const getAllMembers = async (req, res) => {
    try {
        const members = await prisma.member.findMany({
            select: { member_id: true, username: true, full_name: true, role: true }
        });
        res.json(members);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getMemberById = async (req, res) => {
    try {
        const member = await prisma.member.findUnique({
            where: { member_id: parseInt(req.params.id) },
            include: { Borrowings: true }
        });
        if (!member) return res.status(404).json({ message: 'Member not found' });
        res.json(member);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { getAllMembers, getMemberById };
