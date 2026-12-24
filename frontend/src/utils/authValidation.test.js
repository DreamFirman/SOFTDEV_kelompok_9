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
    expect(validateLogin({ email: 'winda-email', password: 'password123' })).toEqual({
      email: 'Format email tidak valid atau melebihi 100 karakter.',
    });
  });

  it('menerima data login yang valid', () => {
    expect(validateLogin({ email: 'winda@example.com', password: 'password123' })).toEqual({});
  });

  it('menolak email login yang melebihi 100 karakter', () => {
    const email = `${'a'.repeat(89)}@example.com`;

    expect(email).toHaveLength(101);
    expect(validateLogin({ email, password: 'password123' })).toEqual({
      email: 'Format email tidak valid atau melebihi 100 karakter.',
    });
  });

  it('menolak password login yang melebihi 72 byte UTF-8', () => {
    const password = 'p'.repeat(73);

    expect(validateLogin({ email: 'winda@example.com', password })).toEqual({
      password: 'Password tidak boleh melebihi 72 byte.',
    });
  });
});

describe('validateRegister', () => {
  it('menolak seluruh field register yang kosong', () => {
    expect(validateRegister({ name: '', email: '', password: '', confirmPassword: '' })).toEqual({
      name: 'Nama lengkap wajib diisi.',
      email: 'Email wajib diisi.',
      password: 'Password wajib diisi.',
      confirmPassword: 'Konfirmasi password wajib diisi.',
    });
  });

  it('menolak nama yang hanya berisi whitespace', () => {
    expect(validateRegister({
      name: '   ', email: 'winda@example.com', password: 'password123', confirmPassword: 'password123',
    })).toEqual({ name: 'Nama lengkap wajib diisi.' });
  });

  it('menolak nama yang kurang dari 3 karakter', () => {
    expect(validateRegister({
      name: 'Wi', email: 'winda@example.com', password: 'password123', confirmPassword: 'password123',
    })).toEqual({ name: 'Nama minimal 3 karakter.' });
  });

  it('menolak nama yang melebihi 100 karakter', () => {
    expect(validateRegister({
      name: 'N'.repeat(101), email: 'winda@example.com', password: 'password123', confirmPassword: 'password123',
    })).toEqual({ name: 'Nama maksimal 100 karakter.' });
  });

  it('menolak format email register yang tidak valid', () => {
    expect(validateRegister({
      name: 'Winda', email: 'email-salah', password: 'password123', confirmPassword: 'password123',
    })).toEqual({ email: 'Format email tidak valid atau melebihi 100 karakter.' });
  });

  it('menolak email register yang melebihi 100 karakter', () => {
    const email = `${'a'.repeat(89)}@example.com`;

    expect(email).toHaveLength(101);
    expect(validateRegister({
      name: 'Winda', email, password: 'password123', confirmPassword: 'password123',
    })).toEqual({ email: 'Format email tidak valid atau melebihi 100 karakter.' });
  });

  it('menolak password yang kurang dari 8 karakter', () => {
    expect(validateRegister({
      name: 'Winda', email: 'winda@example.com', password: '1234567', confirmPassword: '1234567',
    })).toEqual({ password: 'Password minimal 8 karakter.' });
  });

  it('menolak password yang melebihi 72 byte UTF-8', () => {
    const password = 'p'.repeat(73);

    expect(validateRegister({
      name: 'Winda', email: 'winda@example.com', password, confirmPassword: password,
    })).toEqual({ password: 'Password tidak boleh melebihi 72 byte.' });
  });

  it('menolak konfirmasi password yang tidak sama', () => {
    expect(validateRegister({
      name: 'Winda', email: 'winda@example.com', password: 'password123', confirmPassword: 'password321',
    })).toEqual({ confirmPassword: 'Konfirmasi password tidak sama.' });
  });

  it('menerima seluruh data register yang valid', () => {
    expect(validateRegister({
      name: 'Winda Alfi', email: 'winda@example.com', password: 'password123', confirmPassword: 'password123',
    })).toEqual({});
  });

  it('menerima nama dan password tepat pada batas minimum', () => {
    expect(validateRegister({
      name: 'Ani', email: 'ani@example.com', password: '12345678', confirmPassword: '12345678',
    })).toEqual({});
  });

  it('menerima nama, email, dan password tepat pada batas maksimum', () => {
    const name = 'N'.repeat(100);
    const email = `${'a'.repeat(88)}@example.com`;
    const password = 'p'.repeat(72);

    expect(name).toHaveLength(100);
    expect(email).toHaveLength(100);
    expect(password).toHaveLength(72);
    expect(validateRegister({ name, email, password, confirmPassword: password })).toEqual({});
  });

  it('menghitung batas password berdasarkan byte UTF-8, bukan hanya jumlah karakter', () => {
    const passwordAtLimit = 'é'.repeat(36); // 36 karakter, 72 byte UTF-8
    const passwordOverLimit = `${'é'.repeat(36)}a`; // 73 byte UTF-8

    expect(validateRegister({
      name: 'Winda', email: 'winda@example.com', password: passwordAtLimit, confirmPassword: passwordAtLimit,
    })).toEqual({});
    expect(validateRegister({
      name: 'Winda', email: 'winda@example.com', password: passwordOverLimit, confirmPassword: passwordOverLimit,
    })).toEqual({ password: 'Password tidak boleh melebihi 72 byte.' });
  });
});
