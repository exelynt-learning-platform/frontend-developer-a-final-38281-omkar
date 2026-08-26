import React from 'react';
import { Provider } from 'react-redux';
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import { store } from './store';
import EmployeePage from './pages/EmployeePage';

// ─── MUI Dark Theme ───────────────────────────────────────────────────────────

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary:   { main: '#6366f1' },
    secondary: { main: '#8b5cf6' },
    background: {
      default: '#0f0f1a',
      paper:   '#1a1a2e',
    },
    text: {
      primary:   '#e2e8f0',
      secondary: '#94a3b8',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
  },
  shape: { borderRadius: 12 },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': { borderColor: 'rgba(99,102,241,0.25)' },
            '&:hover fieldset': { borderColor: 'rgba(99,102,241,0.5)' },
            '&.Mui-focused fieldset': { borderColor: '#6366f1' },
          },
          '& .MuiInputBase-input': { color: '#e2e8f0' },
          '& .MuiInputLabel-root': { color: '#64748b' },
          '& .MuiInputLabel-root.Mui-focused': { color: '#6366f1' },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(99,102,241,0.25)' },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(99,102,241,0.5)' },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#6366f1' },
          color: '#e2e8f0',
        },
        icon: { color: '#64748b' },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          '&:hover': { background: 'rgba(99,102,241,0.15)' },
          '&.Mui-selected': {
            background: 'rgba(99,102,241,0.2)',
            '&:hover': { background: 'rgba(99,102,241,0.25)' },
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          background: 'rgba(30,30,50,0.95)',
          border: '1px solid rgba(99,102,241,0.2)',
          fontSize: '0.75rem',
        },
      },
    },
  },
});

// ─── App ──────────────────────────────────────────────────────────────────────

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <EmployeePage />
      </ThemeProvider>
    </Provider>
  );
}

export default App;
