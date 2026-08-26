import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
  configureStore,
} from '@reduxjs/toolkit';
import type { Employee, Country, EmployeeFormValues, RequestStatus } from './types';
import {
  fetchEmployeesAPI,
  searchEmployeeByIdAPI,
  createEmployeeAPI,
  updateEmployeeAPI,
  deleteEmployeeAPI,
  fetchCountriesAPI,
} from './api';

// ─── Employee Entity Adapter ──────────────────────────────────────────────────

const employeeAdapter = createEntityAdapter<Employee>();

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const fetchEmployees = createAsyncThunk(
  'employees/fetchAll',
  async () => fetchEmployeesAPI(),
);

export const searchEmployee = createAsyncThunk(
  'employees/search',
  async (id: string) => searchEmployeeByIdAPI(id),
);

export const createEmployee = createAsyncThunk(
  'employees/create',
  async (values: EmployeeFormValues) => createEmployeeAPI(values),
);

export const updateEmployee = createAsyncThunk(
  'employees/update',
  async ({ id, values }: { id: string; values: EmployeeFormValues }) =>
    updateEmployeeAPI(id, values),
);

export const deleteEmployee = createAsyncThunk(
  'employees/delete',
  async (id: string) => deleteEmployeeAPI(id),
);

export const fetchCountries = createAsyncThunk(
  'countries/fetchAll',
  async () => fetchCountriesAPI(),
);

// ─── Employee Slice ───────────────────────────────────────────────────────────

interface EmployeeExtraState {
  status: RequestStatus;
  error: string | null;
  searchResult: Employee | null;
  searchStatus: 'idle' | 'not-found' | 'found';
}

const employeeSlice = createSlice({
  name: 'employees',
  initialState: employeeAdapter.getInitialState<EmployeeExtraState>({
    status: 'idle',
    error: null,
    searchResult: null,
    searchStatus: 'idle',
  }),
  reducers: {
    clearSearch(state) {
      state.searchResult = null;
      state.searchStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    // fetchEmployees
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.status = 'succeeded';
        employeeAdapter.setAll(state, action.payload);
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to fetch employees';
      });

    // searchEmployee
    builder
      .addCase(searchEmployee.fulfilled, (state, action) => {
        if (action.payload) {
          state.searchResult = action.payload;
          state.searchStatus = 'found';
        } else {
          state.searchResult = null;
          state.searchStatus = 'not-found';
        }
      });

    // createEmployee
    builder.addCase(createEmployee.fulfilled, (state, action) => {
      employeeAdapter.addOne(state, action.payload);
    });

    // updateEmployee
    builder.addCase(updateEmployee.fulfilled, (state, action) => {
      employeeAdapter.upsertOne(state, action.payload);
    });

    // deleteEmployee
    builder.addCase(deleteEmployee.fulfilled, (state, action) => {
      employeeAdapter.removeOne(state, action.payload);
    });
  },
});

// ─── Country Slice ────────────────────────────────────────────────────────────



const countrySlice = createSlice({
  name: 'countries',
  initialState: {
    countries: [] as Country[],
    status: 'idle' as RequestStatus,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.countries = action.payload;
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to fetch countries';
      });
  },
});

// ─── Store ────────────────────────────────────────────────────────────────────

export const store = configureStore({
  reducer: {
    employees: employeeSlice.reducer,
    countries: countrySlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// ─── Actions ──────────────────────────────────────────────────────────────────

export const { clearSearch } = employeeSlice.actions;

// ─── Selectors ────────────────────────────────────────────────────────────────

export const {
  selectAll: selectAllEmployees,
  selectById: selectEmployeeById,
  selectIds: selectEmployeeIds,
} = employeeAdapter.getSelectors((state: RootState) => state.employees);

export const selectEmployeeStatus  = (s: RootState) => s.employees.status;
export const selectEmployeeError   = (s: RootState) => s.employees.error;
export const selectSearchResult    = (s: RootState) => s.employees.searchResult;
export const selectSearchStatus    = (s: RootState) => s.employees.searchStatus;
export const selectCountries       = (s: RootState) => s.countries.countries;
export const selectCountriesStatus = (s: RootState) => s.countries.status;
