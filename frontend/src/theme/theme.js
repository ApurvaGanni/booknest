import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2E7D32',
      light: '#60AD5E',
      dark: '#005005',
    },
    secondary: {
      main: '#5D4037',
      light: '#8B6B61',
      dark: '#321911',
    },
    background: {
      default: '#F9F5F0',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Merriweather", "Open Sans", sans-serif',
    h1: { 
      fontFamily: '"Merriweather", serif', 
      fontWeight: 700,
      '@media (max-width:600px)': {
        fontSize: '2.2rem',
      },
    },
    h2: { 
      fontFamily: '"Merriweather", serif', 
      fontWeight: 600,
      position: 'relative',
      display: 'inline-block',
      '&:after': {
        content: '""',
        position: 'absolute',
        bottom: -10,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 80,
        height: 4,
        backgroundColor: '#2E7D32',
        borderRadius: 8
      }
    },
    h3: { 
      fontFamily: '"Merriweather", serif', 
      fontWeight: 500 
    },
    button: { 
      textTransform: 'none', 
      fontWeight: 600,
      borderRadius: 8,
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(45deg, #2E7D32 30%, #5D4037 90%)',
          boxShadow: '0 3px 5px 2px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 24px',
          textTransform: 'none',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
  },
});

export default theme;
