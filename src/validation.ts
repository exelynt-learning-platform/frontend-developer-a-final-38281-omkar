import { object, string, number, mixed } from 'yup';

export const employeeSchema = object({
  name: string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(80, 'Name must be at most 80 characters')
    .required('Name is required'),

  email: string()
    .trim()
    .email('Enter a valid email address')
    .required('Email is required'),

  department: string()
    .trim()
    .min(2, 'Department must be at least 2 characters')
    .required('Department is required'),

  position: string()
    .trim()
    .min(2, 'Position must be at least 2 characters')
    .required('Position is required'),

  salary: number()
    .typeError('Salary must be a number')
    .positive('Salary must be greater than 0')
    .required('Salary is required'),

  country: string().required('Country is required'),

  hireDate: string().required('Hire date is required'),

  status: mixed<'active' | 'inactive'>()
    .oneOf(['active', 'inactive'], 'Status must be active or inactive')
    .required('Status is required'),
});
