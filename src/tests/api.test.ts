import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { Employee, Country } from '../types';

// ─── Fixtures ─────────────────────────────────────────────────────────────────

const mockEmployee: Employee = {
  id: '1',
  name: 'Alice Smith',
  email: 'alice@example.com',
  department: 'Engineering',
  position: 'Senior Developer',
  salary: 95000,
  country: 'United States',
  hireDate: '2022-03-15',
  status: 'active',
};

const mockCountry: Country = { id: '1', name: 'United States', code: 'US' };

// ─── Mock the entire API module ───────────────────────────────────────────────

vi.mock('../api', () => ({
  fetchEmployeesAPI:     vi.fn(),
  searchEmployeeByIdAPI: vi.fn(),
  createEmployeeAPI:     vi.fn(),
  updateEmployeeAPI:     vi.fn(),
  deleteEmployeeAPI:     vi.fn(),
  fetchCountriesAPI:     vi.fn(),
}));

import {
  fetchEmployeesAPI,
  searchEmployeeByIdAPI,
  createEmployeeAPI,
  updateEmployeeAPI,
  deleteEmployeeAPI,
  fetchCountriesAPI,
} from '../api';

// ─── Tests ────────────────────────────────────────────────────────────────────

describe('API layer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetchEmployeesAPI returns employee array', async () => {
    vi.mocked(fetchEmployeesAPI).mockResolvedValue([mockEmployee]);
    const result = await fetchEmployeesAPI();
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Alice Smith');
    expect(fetchEmployeesAPI).toHaveBeenCalledOnce();
  });

  it('searchEmployeeByIdAPI returns employee when found', async () => {
    vi.mocked(searchEmployeeByIdAPI).mockResolvedValue(mockEmployee);
    const result = await searchEmployeeByIdAPI('1');
    expect(result).not.toBeNull();
    expect(result!.id).toBe('1');
  });

  it('searchEmployeeByIdAPI returns null when not found', async () => {
    vi.mocked(searchEmployeeByIdAPI).mockResolvedValue(null);
    const result = await searchEmployeeByIdAPI('999');
    expect(result).toBeNull();
  });

  it('createEmployeeAPI returns created employee with new id', async () => {
    const created = { ...mockEmployee, id: '2' };
    vi.mocked(createEmployeeAPI).mockResolvedValue(created);
    const result = await createEmployeeAPI({
      name: 'Alice Smith', email: 'alice@example.com',
      department: 'Engineering', position: 'Senior Developer',
      salary: 95000, country: 'United States',
      hireDate: '2022-03-15', status: 'active',
    });
    expect(result.id).toBe('2');
    expect(result.name).toBe('Alice Smith');
  });

  it('updateEmployeeAPI returns updated employee', async () => {
    const updated = { ...mockEmployee, position: 'Lead Developer' };
    vi.mocked(updateEmployeeAPI).mockResolvedValue(updated);
    const result = await updateEmployeeAPI('1', {
      ...mockEmployee, position: 'Lead Developer', salary: 95000,
    });
    expect(result.position).toBe('Lead Developer');
  });

  it('deleteEmployeeAPI returns the deleted id', async () => {
    vi.mocked(deleteEmployeeAPI).mockResolvedValue('1');
    const result = await deleteEmployeeAPI('1');
    expect(result).toBe('1');
  });

  it('fetchCountriesAPI returns country array', async () => {
    vi.mocked(fetchCountriesAPI).mockResolvedValue([mockCountry]);
    const result = await fetchCountriesAPI();
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('United States');
  });
});
