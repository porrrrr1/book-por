import api from './client';

export const register = async (username, password, full_name, role = 'user') => {
    const response = await api.post('/auth/register', { username, password, full_name, role });
    return response.data;
};

export const login = async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    return response.data;
};

export const getProfile = async () => {
    const response = await api.get('/auth/profile');
    return response.data;
};
