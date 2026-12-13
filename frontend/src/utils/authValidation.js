
export function validateLogin(values) {
    const errors = {};

    if (!values.email?.trim()) {
        errors.email = 'Email wajib diisi.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
        errors.email = 'Format email tidak valid.';
    }

    if (!values.password) {
        errors.password = 'Password wajib diisi.';
    }

    return errors;
}

export function validateRegister(values) {
    const errors = {};

    if (!values.name?.trim()) {
        errors.name = 'Nama lengkap wajib diisi.';
    } else if (values.name.trim().length < 3) {
        errors.name = 'Nama minimal 3 karakter.';
    }

    if (!values.email?.trim()) {
        errors.email = 'Email wajib diisi.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
        errors.email = 'Format email tidak valid.';
    }

    if (!values.password) {
        errors.password = 'Password wajib diisi.';
    } else if (values.password.length < 8) {
        errors.password = 'Password minimal 8 karakter.';
    }

    if (!values.confirmPassword) {
        errors.confirmPassword = 'Konfirmasi password wajib diisi.';
    } else if (values.password !== values.confirmPassword) {
        errors.confirmPassword = 'Konfirmasi password tidak sama.';
    }

    return errors;
}
