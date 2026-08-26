import axios from 'axios';
import type { Employee, Country, EmployeeFormValues } from './types';

// ─── Base URLs ────────────────────────────────────────────────────────────────
// MockAPI.io project — replace PROJECT_ID with your actual project ID.
const BASE_URL = 'https://6a8dae84baf2ac84246d59bd.mockapi.io/api/v1/';

const employeeApi = axios.create({ baseURL: `${BASE_URL}` });
const countryApi = axios.create({ baseURL: `${BASE_URL}` });

// ─── Employee API ─────────────────────────────────────────────────────────────

/** Fetch all employees */
export async function fetchEmployeesAPI(): Promise<Employee[]> {
  const { data } = await employeeApi.get<Employee[]>('/employees');
  return data;
}

/** Search employee by ID */
export async function searchEmployeeByIdAPI(id: string): Promise<Employee | null> {
  try {
    const { data } = await employeeApi.get<Employee>(`/employees/${id}`);
    return data;
  } catch {
    return null;
  }
}

/** Create a new employee */
export async function createEmployeeAPI(values: EmployeeFormValues): Promise<Employee> {
  const { data } = await employeeApi.post<Employee>('/employees', {
    ...values,
    salary: Number(values.salary),
  });
  return data;
}

/** Update an existing employee */
export async function updateEmployeeAPI(
  id: string,
  values: EmployeeFormValues,
): Promise<Employee> {
  const { data } = await employeeApi.put<Employee>(`/employees/${id}`, {
    ...values,
    salary: Number(values.salary),
  });
  return data;
}

/** Delete an employee */
export async function deleteEmployeeAPI(id: string): Promise<string> {
  await employeeApi.delete(`/employees/${id}`);
  return id;
}

// ─── Country API ──────────────────────────────────────────────────────────────

/** Fetch all countries */
export async function fetchCountriesAPI(): Promise<Country[]> {
  const { data } = await countryApi.get<Country[]>('/countries');
  return data;
}
