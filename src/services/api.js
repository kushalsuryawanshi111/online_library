import axios from 'axios';


const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Books API
export const bookAPI = {
  getAll: () => api.get('/books'),
  getById: (id) => api.get(`/books/${id}`),
  create: (book) => api.post('/books', book),
  update: (id, book) => api.put(`/books/${id}`, book),
  delete: (id) => api.delete(`/books/${id}`),
  getAvailable: () => api.get('/books/available'),
  searchByTitle: (title) => api.get(`/books/search/title?title=${title}`),
  searchByAuthor: (author) => api.get(`/books/search/author?author=${author}`),
};

// Users API
export const userAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (user) => api.post('/users', user),
  update: (id, user) => api.put(`/users/${id}`, user),
  delete: (id) => api.delete(`/users/${id}`),
};

// Loans API
export const loanAPI = {
  getAll: () => api.get('/loans'),
  getById: (id) => api.get(`/loans/${id}`),
  create: (loan) => api.post('/loans', loan),
  returnBook: (id) => api.put(`/loans/${id}/return`),
  getByUserId: (userId) => api.get(`/loans/user/${userId}`),
  getActive: () => api.get('/loans/active'),
};

export default api;