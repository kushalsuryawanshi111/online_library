import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { 
  Container, 
  AppBar, 
  Toolbar, 
  Typography, 
  Box, 
  Tabs, 
  Tab 
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import LoanList from './components/LoanList';
import LoanForm from './components/LoanForm';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8,
  },
});

function NavigationTabs() {
  const location = useLocation();
  const navigate = useNavigate();

  const getCurrentTab = () => {
    const path = location.pathname;
    if (path.startsWith('/books')) return 0;
    if (path.startsWith('/users')) return 1;
    if (path.startsWith('/loans')) return 2;
    return 0;
  };

  const handleTabChange = (event, newValue) => {
    switch (newValue) {
      case 0:
        navigate('/books');
        break;
      case 1:
        navigate('/users');
        break;
      case 2:
        navigate('/loans');
        break;
      default:
        navigate('/books');
    }
  };

  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
      <Tabs 
        value={getCurrentTab()} 
        onChange={handleTabChange}
        className="nav-tabs"
      >
        <Tab 
          label="Books" 
          className="nav-tab"
        />
        <Tab 
          label="Users" 
          className="nav-tab"
        />
        <Tab 
          label="Loans" 
          className="nav-tab"
        />
      </Tabs>
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="app-container">
          <AppBar position="static" className="app-header">
            <Toolbar>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                📚 Online Library System
              </Typography>
            </Toolbar>
          </AppBar>
          
          <Container maxWidth="xl" className="main-content">
            <NavigationTabs />
            <Box className="fade-in">
              <Routes>
                <Route path="/" element={<Navigate to="/books" replace />} />
                <Route path="/books" element={<BookList />} />
                <Route path="/books/new" element={<BookForm />} />
                <Route path="/books/edit/:id" element={<BookForm />} />
                <Route path="/users" element={<UserList />} />
                <Route path="/users/new" element={<UserForm />} />
                <Route path="/users/edit/:id" element={<UserForm />} />
                <Route path="/loans" element={<LoanList />} />
                <Route path="/loans/new" element={<LoanForm />} />
              </Routes>
            </Box>
          </Container>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;