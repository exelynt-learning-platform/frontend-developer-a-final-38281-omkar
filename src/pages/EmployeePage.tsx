import React, { useEffect, useState, useCallback } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Fade,
  Slide,
  Snackbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';

import { useAppDispatch, useAppSelector } from '../hooks';
import {
  fetchEmployees,
  fetchCountries,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployee,
  clearSearch,
  selectAllEmployees,
  selectEmployeeStatus,
  selectEmployeeError,
  selectSearchResult,
  selectSearchStatus,
  selectCountries,
} from '../store';
import type { Employee, EmployeeFormValues } from '../types';

import EmployeeSearch from '../components/EmployeeSearch';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeForm from '../components/EmployeeForm';

// ─── Component ────────────────────────────────────────────────────────────────

const EmployeePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Selectors
  const employees    = useAppSelector(selectAllEmployees);
  const status       = useAppSelector(selectEmployeeStatus);
  const error        = useAppSelector(selectEmployeeError);
  const searchResult = useAppSelector(selectSearchResult);
  const searchStatus = useAppSelector(selectSearchStatus);
  const countries    = useAppSelector(selectCountries);

  // Local UI state
  const [formOpen, setFormOpen]           = useState(false);
  const [editTarget, setEditTarget]       = useState<Employee | null>(null);
  const [deleteTarget, setDeleteTarget]   = useState<Employee | null>(null);
  const [searchQuery, setSearchQuery]     = useState('');
  const [snack, setSnack]                 = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  // ─── Bootstrap ─────────────────────────────────────────────────────────────

  useEffect(() => {
    dispatch(fetchEmployees());
    dispatch(fetchCountries());
  }, [dispatch]);

  // ─── Snackbar helpers ──────────────────────────────────────────────────────

  const showSnack = (message: string, severity: 'success' | 'error' = 'success') =>
    setSnack({ open: true, message, severity });

  // ─── Handlers ──────────────────────────────────────────────────────────────

  const handleAddNew = () => {
    setEditTarget(null);
    setFormOpen(true);
  };

  const handleEdit = useCallback((emp: Employee) => {
    setEditTarget(emp);
    setFormOpen(true);
  }, []);

  const handleFormSubmit = async (values: EmployeeFormValues) => {
    try {
      if (editTarget) {
        await dispatch(updateEmployee({ id: editTarget.id, values })).unwrap();
        showSnack('Employee updated successfully.');
      } else {
        await dispatch(createEmployee(values)).unwrap();
        showSnack('Employee created successfully.');
      }
      setFormOpen(false);
      setEditTarget(null);
    } catch {
      showSnack('Operation failed. Please try again.', 'error');
    }
  };

  const handleDeleteRequest = useCallback((emp: Employee) => {
    setDeleteTarget(emp);
  }, []);

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await dispatch(deleteEmployee(deleteTarget.id)).unwrap();
      showSnack(`${deleteTarget.name} was deleted.`);
    } catch {
      showSnack('Delete failed. Please try again.', 'error');
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      dispatch(searchEmployee(searchQuery.trim()));
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    dispatch(clearSearch());
  };

  // ─── Derived data ──────────────────────────────────────────────────────────

  // If there is an active search result, show only that. Otherwise show all.
  const displayedEmployees =
    searchStatus === 'found' && searchResult
      ? [searchResult]
      : searchStatus === 'idle'
      ? employees
      : [];

  return (
    <Box sx={{ minHeight: '100vh', background: '#0f0f1a', p: { xs: 2, md: 4 } }}>
      {/* ─── Header ─────────────────────────────────────────────────── */}
      <Box
        sx={{
          display: 'flex',
          alignItems: { xs: 'flex-start', sm: 'center' },
          flexDirection: { xs: 'column', sm: 'row' },
          gap: { xs: 1.5, sm: 2 },
          mb: { xs: 3, md: 4 },
        }}
      >
        {/* Logo + title */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
          <Box
            sx={{
              width: { xs: 40, md: 48 },
              height: { xs: 40, md: 48 },
              borderRadius: 2.5,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(99,102,241,0.4)',
              flexShrink: 0,
            }}
          >
            <PeopleAltIcon sx={{ color: '#fff', fontSize: { xs: '1.2rem', md: '1.5rem' } }} />
          </Box>
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '1.35rem', sm: '1.6rem', md: '2.125rem' },
                background: 'linear-gradient(135deg, #e2e8f0, #a5b4fc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1.1,
              }}
            >
              Employee Management
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b', mt: 0.25, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
              Manage your workforce with ease
            </Typography>
          </Box>
        </Box>

        {/* Right side: employee count + add button */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            width: { xs: '100%', sm: 'auto' },
            justifyContent: { xs: 'space-between', sm: 'flex-end' },
          }}
        >
          <Chip
            label={`${employees.length} employee${employees.length !== 1 ? 's' : ''}`}
            size="small"
            sx={{
              background: 'rgba(99,102,241,0.15)',
              color: '#a5b4fc',
              fontWeight: 700,
              fontSize: { xs: '0.7rem', sm: '0.75rem' },
            }}
          />
          <Button
            id="btn-add-employee"
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddNew}
            size={isMobile ? 'small' : 'medium'}
            sx={{
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              fontWeight: 700,
              borderRadius: 2,
              px: { xs: 1.5, sm: 2.5 },
              fontSize: { xs: '0.8rem', sm: '0.875rem' },
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 14px rgba(99,102,241,0.4)',
              '&:hover': {
                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                boxShadow: '0 6px 20px rgba(99,102,241,0.55)',
              },
            }}
          >
            {isMobile ? 'Add' : 'Add Employee'}
          </Button>
        </Box>
      </Box>

      {/* ─── Search bar ─────────────────────────────────────────────── */}
      <Box sx={{ mb: { xs: 2, md: 3 }, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <EmployeeSearch
          value={searchQuery}
          onChange={setSearchQuery}
          onSearch={handleSearch}
          onClear={handleClearSearch}
        />

        {/* Search feedback */}
        <Fade in={searchStatus === 'not-found'}>
          <Alert
            id="alert-not-found"
            severity="warning"
            sx={{
              borderRadius: 2,
              background: 'rgba(245,158,11,0.1)',
              color: '#fbbf24',
              border: '1px solid rgba(245,158,11,0.25)',
              display: searchStatus === 'not-found' ? 'flex' : 'none',
            }}
          >
            No employee found with ID <strong>&nbsp;{searchQuery}</strong>.
          </Alert>
        </Fade>

        {searchStatus === 'found' && searchResult && (
          <Fade in>
            <Alert
              id="alert-found"
              severity="success"
              onClose={handleClearSearch}
              sx={{
                borderRadius: 2,
                background: 'rgba(52,211,153,0.08)',
                color: '#34d399',
                border: '1px solid rgba(52,211,153,0.2)',
              }}
            >
              Showing result for employee ID <strong>&nbsp;{searchQuery}</strong>.
            </Alert>
          </Fade>
        )}
      </Box>

      {/* ─── Table ──────────────────────────────────────────────────── */}
      <EmployeeTable
        employees={displayedEmployees}
        status={searchStatus === 'idle' ? status : 'succeeded'}
        error={error}
        onEdit={handleEdit}
        onDelete={handleDeleteRequest}
      />

      {/* ─── Form Modal ─────────────────────────────────────────────── */}
      <EmployeeForm
        open={formOpen}
        editEmployee={editTarget}
        countries={countries}
        onSubmit={handleFormSubmit}
        onClose={() => { setFormOpen(false); setEditTarget(null); }}
      />

      {/* ─── Delete Confirmation Dialog ──────────────────────────────── */}
      <Dialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        TransitionComponent={Slide as any}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
            border: '1px solid rgba(239,68,68,0.2)',
            boxShadow: '0 25px 50px rgba(0,0,0,0.6)',
          },
        }}
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pb: 1 }}>
          <WarningAmberIcon sx={{ color: '#f87171' }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#e2e8f0' }}>
            Confirm Deletion
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: '#94a3b8' }}>
            Are you sure you want to delete{' '}
            <strong style={{ color: '#e2e8f0' }}>{deleteTarget?.name}</strong>? This action cannot
            be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button
            id="btn-cancel-delete"
            onClick={() => setDeleteTarget(null)}
            variant="outlined"
            sx={{
              borderColor: 'rgba(99,102,241,0.4)',
              color: '#a5b4fc',
              '&:hover': { borderColor: '#6366f1', background: 'rgba(99,102,241,0.1)' },
            }}
          >
            Cancel
          </Button>
          <Button
            id="btn-confirm-delete"
            onClick={handleDeleteConfirm}
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #ef4444, #dc2626)',
              fontWeight: 700,
              '&:hover': { background: 'linear-gradient(135deg, #dc2626, #b91c1c)' },
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* ─── Snackbar ───────────────────────────────────────────────── */}
      <Snackbar
        open={snack.open}
        autoHideDuration={3500}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          severity={snack.severity}
          variant="filled"
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
          sx={{ borderRadius: 2 }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default EmployeePage;
