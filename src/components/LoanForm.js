import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Save, Cancel } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { loanAPI, bookAPI, userAPI } from '../services/api';

const LoanForm = () => {
  const navigate = useNavigate();
  
  const [loan, setLoan] = useState({
    book: { id: '' },
    user: { id: '' },
  });
  
  const [availableBooks, setAvailableBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadAvailableBooks();
    loadUsers();
  }, []);

  const loadAvailableBooks = async () => {
    try {
      const response = await bookAPI.getAvailable();
      setAvailableBooks(response.data);
    } catch (error) {
      setError('Error loading available books');
    }
  };

  const loadUsers = async () => {
    try {
      const response = await userAPI.getAll();
      setUsers(response.data);
    } catch (error) {
      setError('Error loading users');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'bookId') {
      setLoan(prev => ({
        ...prev,
        book: { id: value },
      }));
    } else if (name === 'userId') {
      setLoan(prev => ({
        ...prev,
        user: { id: value },
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!loan.book.id || !loan.user.id) {
      setError('Please select both book and user');
      return;
    }

    try {
      setLoading(true);
      await loanAPI.create(loan);
      setSuccess('Loan created successfully');
      
      setTimeout(() => {
        navigate('/loans');
      }, 1000);
    } catch (error) {
      setError(error.response?.data || 'Error creating loan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        Create New Loan
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <Box component="form" onSubmit={handleSubmit}>
        <FormControl fullWidth margin="normal">
          <InputLabel>Book *</InputLabel>
          <Select
            name="bookId"
            value={loan.book.id}
            onChange={handleChange}
            label="Book *"
            required
          >
            {availableBooks.map((book) => (
              <MenuItem key={book.id} value={book.id}>
                {book.title} by {book.author} (ISBN: {book.isbn})
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth margin="normal">
          <InputLabel>User *</InputLabel>
          <Select
            name="userId"
            value={loan.user.id}
            onChange={handleChange}
            label="User *"
            required
          >
            {users.map((user) => (
              <MenuItem key={user.id} value={user.id}>
                {user.name} ({user.email})
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
          <Button
            type="submit"
            variant="contained"
            startIcon={loading ? <CircularProgress size={20} /> : <Save />}
            disabled={loading}
          >
            Create Loan
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<Cancel />}
            onClick={() => navigate('/loans')}
          >
            Cancel
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default LoanForm;