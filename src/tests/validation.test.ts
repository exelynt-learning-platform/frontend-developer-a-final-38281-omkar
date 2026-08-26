import { describe, it, expect } from 'vitest';
import { employeeSchema } from '../validation';

// ─── Tests ────────────────────────────────────────────────────────────────────

const validData = {
  name: 'Alice Smith',
  email: 'alice@example.com',
  department: 'Engineering',
  position: 'Developer',
  salary: 75000,
  country: 'United States',
  hireDate: '2022-01-01',
  status: 'active' as const,
};

describe('Validation schema', () => {
  it('passes with valid data', async () => {
    await expect(employeeSchema.validate(validData)).resolves.toBeTruthy();
  });

  it('fails when name is too short', async () => {
    await expect(
      employeeSchema.validate({ ...validData, name: 'A' })
    ).rejects.toThrow('at least 2 characters');
  });

  it('fails when name is missing (empty triggers min-length error)', async () => {
    await expect(
      employeeSchema.validate({ ...validData, name: '' })
    ).rejects.toThrow('at least 2 characters');
  });

  it('fails with an invalid email', async () => {
    await expect(
      employeeSchema.validate({ ...validData, email: 'not-an-email' })
    ).rejects.toThrow('valid email');
  });

  it('fails when salary is negative', async () => {
    await expect(
      employeeSchema.validate({ ...validData, salary: -1000 })
    ).rejects.toThrow('greater than 0');
  });

  it('fails when salary is zero', async () => {
    await expect(
      employeeSchema.validate({ ...validData, salary: 0 })
    ).rejects.toThrow('greater than 0');
  });

  it('fails when salary is not a number', async () => {
    await expect(
      employeeSchema.validate({ ...validData, salary: 'abc' as any })
    ).rejects.toThrow('number');
  });

  it('fails when department is missing (empty triggers min-length error)', async () => {
    await expect(
      employeeSchema.validate({ ...validData, department: '' })
    ).rejects.toThrow('at least 2 characters');
  });

  it('fails when country is missing', async () => {
    await expect(
      employeeSchema.validate({ ...validData, country: '' })
    ).rejects.toThrow('required');
  });

  it('fails when status is an invalid value', async () => {
    await expect(
      employeeSchema.validate({ ...validData, status: 'pending' as any })
    ).rejects.toThrow('active or inactive');
  });

  it('fails when hireDate is missing', async () => {
    await expect(
      employeeSchema.validate({ ...validData, hireDate: '' })
    ).rejects.toThrow('required');
  });
});
