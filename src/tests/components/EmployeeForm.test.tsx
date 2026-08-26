import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, createTheme } from '@mui/material';
import EmployeeForm from '../../components/EmployeeForm';
import type { Country, Employee } from '../../types';

// ─── Fixtures ─────────────────────────────────────────────────────────────────

const mockCountries: Country[] = [
  { id: '1', name: 'United States', code: 'US' },
  { id: '2', name: 'Canada',        code: 'CA' },
];

const mockEmployee: Employee = {
  id: '42',
  name: 'Dana White',
  email: 'dana@example.com',
  department: 'Engineering',
  position: 'Tech Lead',
  salary: 110000,
  country: 'United States',
  hireDate: '2020-06-15',
  status: 'active',
};

// ─── Helper ───────────────────────────────────────────────────────────────────

const darkTheme = createTheme({ palette: { mode: 'dark' } });

function renderForm(
  open: boolean,
  editEmployee: Employee | null,
  onSubmit = vi.fn(),
  onClose = vi.fn(),
) {
  return render(
    <ThemeProvider theme={darkTheme}>
      <EmployeeForm
        open={open}
        editEmployee={editEmployee}
        countries={mockCountries}
        onSubmit={onSubmit}
        onClose={onClose}
      />
    </ThemeProvider>,
  );
}

// ─── Tests ────────────────────────────────────────────────────────────────────

describe('EmployeeForm', () => {
  it('renders "Add New Employee" title when not editing', () => {
    renderForm(true, null);
    expect(screen.getByText('Add New Employee')).toBeInTheDocument();
  });

  it('renders "Edit Employee" title when editing', () => {
    renderForm(true, mockEmployee);
    expect(screen.getByText('Edit Employee')).toBeInTheDocument();
  });

  it('pre-populates fields with editEmployee values', () => {
    renderForm(true, mockEmployee);
    expect(screen.getByDisplayValue('Dana White')).toBeInTheDocument();
    expect(screen.getByDisplayValue('dana@example.com')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Tech Lead')).toBeInTheDocument();
    expect(screen.getByDisplayValue('110000')).toBeInTheDocument();
  });

  it('shows employee ID chip when editing', () => {
    renderForm(true, mockEmployee);
    expect(screen.getByText('ID: 42')).toBeInTheDocument();
  });

  it('calls onClose when Cancel button is clicked', async () => {
    const onClose = vi.fn();
    renderForm(true, null, vi.fn(), onClose);
    const cancelBtn = screen.getByRole('button', { name: /cancel/i });
    await userEvent.click(cancelBtn);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('shows validation error when submitting empty name', async () => {
    renderForm(true, null);
    const form = document.getElementById('employee-form') as HTMLFormElement;
    fireEvent.submit(form);
    // findByText auto-retries until the error appears or timeout
    const errorEl = await screen.findByText('Name must be at least 2 characters', {}, { timeout: 3000 });
    expect(errorEl).toBeInTheDocument();
  });

  it('shows email validation error for invalid email', async () => {
    renderForm(true, null);

    const nameInput = screen.getByLabelText(/full name/i);
    await userEvent.type(nameInput, 'Test User');

    const emailInput = screen.getByLabelText(/email address/i);
    await userEvent.type(emailInput, 'bad-email');

    const form = document.getElementById('employee-form') as HTMLFormElement;
    fireEvent.submit(form);

    const errorEl = await screen.findByText('Enter a valid email address', {}, { timeout: 3000 });
    expect(errorEl).toBeInTheDocument();
  });

  it('does not render when open=false', () => {
    renderForm(false, null);
    expect(screen.queryByText('Add New Employee')).not.toBeInTheDocument();
  });
});
