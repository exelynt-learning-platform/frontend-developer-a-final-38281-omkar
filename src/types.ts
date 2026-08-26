// ─── Domain Types ────────────────────────────────────────────────────────────

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  salary: number;
  country: string;
  hireDate: string;
  status: 'active' | 'inactive';
}

export interface Country {
  id: string;
  name: string;
  code: string;
}

// ─── Form Types ───────────────────────────────────────────────────────────────

export interface EmployeeFormValues {
  name: string;
  email: string;
  department: string;
  position: string;
  salary: number | string;
  country: string;
  hireDate: string;
  status: 'active' | 'inactive';
}

// ─── Redux State Types ────────────────────────────────────────────────────────

export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface EmployeeState {
  ids: string[];
  entities: Record<string, Employee>;
  status: RequestStatus;
  error: string | null;
  searchResult: Employee | null;
  searchStatus: 'idle' | 'not-found' | 'found';
}

export interface CountryState {
  countries: Country[];
  status: RequestStatus;
  error: string | null;
}
