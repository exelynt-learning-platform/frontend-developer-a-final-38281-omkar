import React from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Chip,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { employeeSchema } from '../validation';
import type { Employee, Country, EmployeeFormValues } from '../types';

// ─── Props ────────────────────────────────────────────────────────────────────

interface EmployeeFormProps {
  open: boolean;
  editEmployee: Employee | null;
  countries: Country[];
  onSubmit: (values: EmployeeFormValues) => void;
  onClose: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

const DEPARTMENTS = [
  'Engineering',
  'Design',
  'Product',
  'Marketing',
  'Sales',
  'HR',
  'Finance',
  'Operations',
  'Legal',
  'Customer Support',
];

const EmployeeForm: React.FC<EmployeeFormProps> = ({
  open,
  editEmployee,
  countries,
  onSubmit,
  onClose,
}) => {
  const isEditing = Boolean(editEmployee);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const defaultValues: EmployeeFormValues = {
    name:       editEmployee?.name       ?? '',
    email:      editEmployee?.email      ?? '',
    department: editEmployee?.department ?? '',
    position:   editEmployee?.position   ?? '',
    salary:     editEmployee?.salary     ?? '',
    country:    editEmployee?.country    ?? '',
    hireDate:   editEmployee?.hireDate   ?? '',
    status:     editEmployee?.status     ?? 'active',
  };

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeFormValues>({
    resolver: yupResolver(employeeSchema) as any,
    defaultValues,
  });

  // Re-populate form when editEmployee changes
  React.useEffect(() => {
    reset({
      name:       editEmployee?.name       ?? '',
      email:      editEmployee?.email      ?? '',
      department: editEmployee?.department ?? '',
      position:   editEmployee?.position   ?? '',
      salary:     editEmployee?.salary     ?? '',
      country:    editEmployee?.country    ?? '',
      hireDate:   editEmployee?.hireDate   ?? '',
      status:     editEmployee?.status     ?? 'active',
    });
  }, [editEmployee, reset]);

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleFormSubmit = (values: EmployeeFormValues) => {
    onSubmit(values);
    reset();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      fullScreen={fullScreen}
      PaperProps={{
        sx: {
          borderRadius: fullScreen ? 0 : 3,
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          border: fullScreen ? 'none' : '1px solid rgba(99,102,241,0.2)',
          boxShadow: '0 25px 50px rgba(0,0,0,0.6)',
        },
      }}
    >
      <DialogTitle
        sx={{
          pb: 1,
          borderBottom: '1px solid rgba(99,102,241,0.15)',
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1rem',
          }}
        >
          {isEditing ? '✏️' : '➕'}
        </Box>
        <Typography variant="h6" component="span" sx={{ fontWeight: 700, color: '#e2e8f0' }}>
          {isEditing ? 'Edit Employee' : 'Add New Employee'}
        </Typography>
        {isEditing && (
          <Chip
            label={`ID: ${editEmployee?.id}`}
            size="small"
            sx={{
              ml: 'auto',
              background: 'rgba(99,102,241,0.2)',
              color: '#a5b4fc',
              fontSize: '0.7rem',
            }}
          />
        )}
      </DialogTitle>

      <DialogContent sx={{ pt: 2.5, px: { xs: 2, sm: 3 } }}>
        <Box
          component="form"
          id="employee-form"
          onSubmit={handleSubmit(handleFormSubmit)}
          noValidate
        >
          <Grid container spacing={{ xs: 1.5, sm: 2.5 }}>
            {/* Name */}
            <Grid item xs={12} sm={6}>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    id="field-name"
                    label="Full Name"
                    fullWidth
                    error={!!errors.name}
                    helperText={errors.name?.message}
                    variant="outlined"
                    size="small"
                  />
                )}
              />
            </Grid>

            {/* Email */}
            <Grid item xs={12} sm={6}>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    id="field-email"
                    label="Email Address"
                    fullWidth
                    type="email"
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    variant="outlined"
                    size="small"
                  />
                )}
              />
            </Grid>

            {/* Department */}
            <Grid item xs={12} sm={6}>
              <Controller
                name="department"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth size="small" error={!!errors.department}>
                    <InputLabel id="dept-label">Department</InputLabel>
                    <Select {...field} labelId="dept-label" label="Department" id="field-department">
                      {DEPARTMENTS.map((d) => (
                        <MenuItem key={d} value={d}>
                          {d}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.department && (
                      <FormHelperText>{errors.department.message}</FormHelperText>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

            {/* Position */}
            <Grid item xs={12} sm={6}>
              <Controller
                name="position"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    id="field-position"
                    label="Job Position"
                    fullWidth
                    error={!!errors.position}
                    helperText={errors.position?.message}
                    variant="outlined"
                    size="small"
                  />
                )}
              />
            </Grid>

            {/* Salary */}
            <Grid item xs={12} sm={6}>
              <Controller
                name="salary"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    id="field-salary"
                    label="Annual Salary ($)"
                    fullWidth
                    type="number"
                    error={!!errors.salary}
                    helperText={errors.salary?.message}
                    variant="outlined"
                    size="small"
                    inputProps={{ min: 0 }}
                  />
                )}
              />
            </Grid>

            {/* Country */}
            <Grid item xs={12} sm={6}>
              <Controller
                name="country"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth size="small" error={!!errors.country}>
                    <InputLabel id="country-label">Country</InputLabel>
                    <Select {...field} labelId="country-label" label="Country" id="field-country">
                      {countries.map((c) => (
                        <MenuItem key={c.id} value={c.name}>
                          {c.name}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.country && (
                      <FormHelperText>{errors.country.message}</FormHelperText>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

            {/* Hire Date */}
            <Grid item xs={12} sm={6}>
              <Controller
                name="hireDate"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    id="field-hire-date"
                    label="Hire Date"
                    fullWidth
                    type="date"
                    error={!!errors.hireDate}
                    helperText={errors.hireDate?.message}
                    variant="outlined"
                    size="small"
                    InputLabelProps={{ shrink: true }}
                  />
                )}
              />
            </Grid>

            {/* Status */}
            <Grid item xs={12} sm={6}>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth size="small" error={!!errors.status}>
                    <InputLabel id="status-label">Status</InputLabel>
                    <Select {...field} labelId="status-label" label="Status" id="field-status">
                      <MenuItem value="active">Active</MenuItem>
                      <MenuItem value="inactive">Inactive</MenuItem>
                    </Select>
                    {errors.status && (
                      <FormHelperText>{errors.status.message}</FormHelperText>
                    )}
                  </FormControl>
                )}
              />
            </Grid>
          </Grid>
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          px: { xs: 2, sm: 3 },
          py: { xs: 1.5, sm: 2 },
          borderTop: '1px solid rgba(99,102,241,0.15)',
          gap: 1,
          flexDirection: { xs: 'column-reverse', sm: 'row' },
        }}
      >
        <Button
          id="btn-cancel-form"
          onClick={handleClose}
          variant="outlined"
          sx={{
            borderColor: 'rgba(99,102,241,0.4)',
            color: '#a5b4fc',
            width: { xs: '100%', sm: 'auto' },
            '&:hover': { borderColor: '#6366f1', background: 'rgba(99,102,241,0.1)' },
          }}
        >
          Cancel
        </Button>
        <Button
          id="btn-submit-form"
          type="submit"
          form="employee-form"
          variant="contained"
          disabled={isSubmitting}
          sx={{
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            fontWeight: 700,
            px: 3,
            width: { xs: '100%', sm: 'auto' },
            '&:hover': { background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' },
          }}
        >
          {isSubmitting ? 'Saving…' : isEditing ? 'Save Changes' : 'Create Employee'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EmployeeForm;
