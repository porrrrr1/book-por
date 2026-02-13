import api from './client';

export const getAllBooks = async () => {
    const response = await api.get('/books');
    return response.data;
};

export const addBook = async (title, author) => {
    const response = await api.post('/books', { title, author });
    return response.data;
};

export const borrowBook = async (bookId) => {
    const response = await api.post('/borrow/borrow', { bookId });
    return response.data;
};

export const returnBook = async (borrowId) => {
    const response = await api.post('/borrow/return', { borrowId });
    return response.data;
};
// User history
export const getMyHistory = async () => {
    const response = await api.get('/borrow/history');
    return response.data;
};

// Admin Active Borrows View
export const getActiveBorrows = async () => {
    const response = await api.get('/borrow/active');
    return response.data;
};

export const getAllMembers = async () => {
    const response = await api.get('/admin/members');
    return response.data; // Includes user details
};
