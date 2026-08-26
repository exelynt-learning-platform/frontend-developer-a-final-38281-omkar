import { describe, it, expect, vi } from 'vitest';
import type { Employee } from '../types';

// ─── Mock API (no top-level vars inside factory — hoisting requirement) ────────

vi.mock('../api', () => {
  const emp: Employee = {
    id: '1',
    name: 'Bob Jones',
    email: 'bob@example.com',
    department: 'Marketing',
    position: 'Manager',
    salary: 72000,
    country: 'Canada',
    hireDate: '2021-07-01',
    status: 'active',
  };
  return {
    fetchEmployeesAPI:     vi.fn().mockResolvedValue([emp]),
    searchEmployeeByIdAPI: vi.fn().mockImplementation((id: string) =>
      Promise.resolve(id === '1' ? emp : null)
    ),
    createEmployeeAPI: vi.fn().mockResolvedValue({
      ...emp, id: '2', name: 'Carol Lee',
    }),
    updateEmployeeAPI: vi.fn().mockResolvedValue({ ...emp, position: 'Director' }),
    deleteEmployeeAPI: vi.fn().mockResolvedValue('1'),
    fetchCountriesAPI: vi.fn().mockResolvedValue([{ id: '1', name: 'Canada', code: 'CA' }]),
  };
});

// ─── Import store after mock is set up ────────────────────────────────────────

import {
  store as appStore,
  fetchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployee,
  clearSearch,
  selectAllEmployees,
  selectSearchResult,
  selectSearchStatus,
  selectEmployeeStatus,
} from '../store';

// ─── Tests ────────────────────────────────────────────────────────────────────

describe('Redux store — employee slice', () => {
  it('initial status is idle or succeeded (store is shared)', () => {
    const state = appStore.getState();
    // Status may be idle (fresh) or succeeded (from prior test runs in same module)
    expect(['idle', 'succeeded', 'loading']).toContain(selectEmployeeStatus(state));
  });

  it('fetchEmployees.fulfilled populates entities', async () => {
    await appStore.dispatch(fetchEmployees());
    const state = appStore.getState();
    const employees = selectAllEmployees(state);
    expect(employees.length).toBeGreaterThanOrEqual(1);
    expect(employees.some((e) => e.name === 'Bob Jones')).toBe(true);
  });

  it('createEmployee.fulfilled adds a new entity', async () => {
    await appStore.dispatch(
      createEmployee({
        name: 'Carol Lee', email: 'carol@example.com',
        department: 'Design', position: 'Designer',
        salary: 65000, country: 'Canada',
        hireDate: '2023-01-01', status: 'active',
      })
    );
    const employees = selectAllEmployees(appStore.getState());
    expect(employees.some((e) => e.name === 'Carol Lee')).toBe(true);
  });

  it('updateEmployee.fulfilled updates the entity', async () => {
    await appStore.dispatch(
      updateEmployee({
        id: '1',
        values: {
          name: 'Bob Jones', email: 'bob@example.com',
          department: 'Marketing', position: 'Director',
          salary: 80000, country: 'Canada',
          hireDate: '2021-07-01', status: 'active',
        },
      })
    );
    const employee = selectAllEmployees(appStore.getState()).find((e) => e.id === '1');
    expect(employee?.position).toBe('Director');
  });

  it('deleteEmployee.fulfilled removes the entity', async () => {
    await appStore.dispatch(deleteEmployee('1'));
    const employees = selectAllEmployees(appStore.getState());
    expect(employees.find((e) => e.id === '1')).toBeUndefined();
  });

  it('searchEmployee — found sets searchStatus=found', async () => {
    await appStore.dispatch(fetchEmployees()); // re-populate
    await appStore.dispatch(searchEmployee('1'));
    const state = appStore.getState();
    expect(selectSearchStatus(state)).toBe('found');
    expect(selectSearchResult(state)).not.toBeNull();
  });

  it('searchEmployee — not-found sets searchStatus=not-found', async () => {
    await appStore.dispatch(searchEmployee('999'));
    const state = appStore.getState();
    expect(selectSearchStatus(state)).toBe('not-found');
    expect(selectSearchResult(state)).toBeNull();
  });

  it('clearSearch resets search state', () => {
    appStore.dispatch(clearSearch());
    const state = appStore.getState();
    expect(selectSearchStatus(state)).toBe('idle');
    expect(selectSearchResult(state)).toBeNull();
  });
});
