import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  Box,
  Chip,
  Alert,
  Snackbar,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { loanAPI } from '../services/api';

const LoanList = () => {
  const [loans, setLoans] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const navigate = useNavigate();

  useEffect(() => {
    loadLoans();
  }, []);

  const loadLoans = async () => {
    try {
      const response = await loanAPI.getAll();
      setLoans(response.data);
    } catch (error) {
      showSnackbar('Error loading loans', 'error');
    }
  };

  const handleReturnBook = async (loanId) => {
    try {
      await loanAPI.returnBook(loanId);
      showSnackbar('Book returned successfully', 'success');
      loadLoans(); // Reload loans to update status
    } catch (error) {
      showSnackbar('Error returning book', 'error');
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const getStatusColor = (loan) => {
    if (loan.returnDate) return 'success';
    const dueDate = new Date(loan.dueDate);
    const today = new Date();
    if (dueDate < today) return 'error';
    return 'warning';
  };

  const getStatusText = (loan) => {
    if (loan.returnDate) return 'Returned';
    const dueDate = new Date(loan.dueDate);
    const today = new Date();
    if (dueDate < today) return 'Overdue';
    return 'Active';
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Loans
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/loans/new')}
        >
          New Loan
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Book</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Loan Date</TableCell>
              <TableCell>Due Date</TableCell>
              <TableCell>Return Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loans.map((loan) => (
              <TableRow key={loan.id}>
                <TableCell>{loan.book.title}</TableCell>
                <TableCell>{loan.user.name}</TableCell>
                <TableCell>{new Date(loan.loanDate).toLocaleDateString()}</TableCell>
                <TableCell>{new Date(loan.dueDate).toLocaleDateString()}</TableCell>
                <TableCell>
                  {loan.returnDate ? new Date(loan.returnDate).toLocaleDateString() : '-'}
                </TableCell>
                <TableCell>
                  <Chip
                    label={getStatusText(loan)}
                    color={getStatusColor(loan)}
                    size="small"
                  />
                </TableCell>
                <TableCell align="center">
                  {!loan.returnDate && (
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleReturnBook(loan.id)}
                    >
                      Return
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default LoanList;