const MIN_NAME_LENGTH = 3;
const MAX_NAME_LENGTH = 100;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_BYTES = 72;
const MAX_EMAIL_LENGTH = 100;
const EMAIL_PATTERN = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

// Batas password mengikuti kapasitas input bcrypt pada backend (maksimal 72 byte UTF-8).
function passwordByteLength(password) {
    return new TextEncoder().encode(password).length;
}

function validateEmail(email) {
    return email.length <= MAX_EMAIL_LENGTH && EMAIL_PATTERN.test(email);
}

export function validateLogin(values) {
    const errors = {};
    const email = typeof values.email === 'string' ? values.email.trim() : '';
    const password = typeof values.password === 'string' ? values.password : '';

    if (!email) {
        errors.email = 'Email wajib diisi.';
    } else if (!validateEmail(email)) {
        errors.email = 'Format email tidak valid atau melebihi 100 karakter.';
    }

    if (!password) {
        errors.password = 'Password wajib diisi.';
    } else if (passwordByteLength(password) > MAX_PASSWORD_BYTES) {
        errors.password = 'Password tidak boleh melebihi 72 byte.';
    }

    return errors;
}

export function validateRegister(values) {
    const errors = {};
    const name = typeof values.name === 'string' ? values.name.trim() : '';
    const email = typeof values.email === 'string' ? values.email.trim() : '';
    const password = typeof values.password === 'string' ? values.password : '';
    const confirmPassword = typeof values.confirmPassword === 'string'
        ? values.confirmPassword
        : '';

    if (!name) {
        errors.name = 'Nama lengkap wajib diisi.';
    } else if (name.length < MIN_NAME_LENGTH) {
        errors.name = 'Nama minimal 3 karakter.';
    } else if (name.length > MAX_NAME_LENGTH) {
        errors.name = 'Nama maksimal 100 karakter.';
    }

    if (!email) {
        errors.email = 'Email wajib diisi.';
    } else if (!validateEmail(email)) {
        errors.email = 'Format email tidak valid atau melebihi 100 karakter.';
    }

    if (!password) {
        errors.password = 'Password wajib diisi.';
    } else if (password.length < MIN_PASSWORD_LENGTH) {
        errors.password = 'Password minimal 8 karakter.';
    } else if (passwordByteLength(password) > MAX_PASSWORD_BYTES) {
        errors.password = 'Password tidak boleh melebihi 72 byte.';
    }

    if (!confirmPassword) {
        errors.confirmPassword = 'Konfirmasi password wajib diisi.';
    } else if (password !== confirmPassword) {
        errors.confirmPassword = 'Konfirmasi password tidak sama.';
    }

    return errors;
}
