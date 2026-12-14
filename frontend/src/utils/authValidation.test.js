import { describe, it, expect } from 'vitest';
import { validateLogin, validateRegister } from './authValidation';

describe('validateLogin', () => {
  it('menolak form login yang kosong', () => {
    expect(validateLogin({ email: '', password: '' })).toEqual({
      email: 'Email wajib diisi.',
      password: 'Password wajib diisi.',
    });
  });

  it('menolak format email yang tidak valid', () => {
    expect(validateLogin({
      email: 'winda-email',
      password: 'password123',
    })).toEqual({
      email: 'Format email tidak valid.',
    });
  });

  it('menerima data login yang valid', () => {
    expect(validateLogin({
      email: 'winda@example.com',
      password: 'password123',
    })).toEqual({});
  });
});

describe('validateRegister', () => {
  it('menolak seluruh field register yang kosong', () => {
    expect(validateRegister({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    })).toEqual({
      name: 'Nama lengkap wajib diisi.',
      email: 'Email wajib diisi.',
      password: 'Password wajib diisi.',
      confirmPassword: 'Konfirmasi password wajib diisi.',
    });
  });

  it('menolak nama yang kurang dari 3 karakter', () => {
    expect(validateRegister({
      name: 'Wi',
      email: 'winda@example.com',
      password: 'password123',
      confirmPassword: 'password123',
    })).toEqual({
      name: 'Nama minimal 3 karakter.',
    });
  });

  it('menolak format email register yang tidak valid', () => {
    expect(validateRegister({
      name: 'Winda',
      email: 'email-salah',
      password: 'password123',
      confirmPassword: 'password123',
    })).toEqual({
      email: 'Format email tidak valid.',
    });
  });

  it('menolak password yang kurang dari 8 karakter', () => {
    expect(validateRegister({
      name: 'Winda',
      email: 'winda@example.com',
      password: '1234567',
      confirmPassword: '1234567',
    })).toEqual({
      password: 'Password minimal 8 karakter.',
    });
  });

  it('menolak konfirmasi password yang tidak sama', () => {
    expect(validateRegister({
      name: 'Winda',
      email: 'winda@example.com',
      password: 'password123',
      confirmPassword: 'password321',
    })).toEqual({
      confirmPassword: 'Konfirmasi password tidak sama.',
    });
  });

  it('menerima seluruh data register yang valid', () => {
    expect(validateRegister({
      name: 'Winda Alfi',
      email: 'winda@example.com',
      password: 'password123',
      confirmPassword: 'password123',
    })).toEqual({});
  });
});
