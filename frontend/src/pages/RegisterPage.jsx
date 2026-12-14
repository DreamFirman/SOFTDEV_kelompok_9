import { useState } from 'react';
import { UserRound, Mail } from 'lucide-react';

import Logo from '../components/Logo';
import AuthInput from '../components/auth/AuthInput';
import PasswordInput from '../components/auth/PasswordInput';
import AuthButton from '../components/auth/AuthButton';

import { validateRegister } from '../utils/authValidation';
import { registerUser } from '../services/authService';

export default function RegisterPage({
    onLogin,
    onRegisterSuccess
}) {
    const [values, setValues] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;

        setValues((prev) => ({
            ...prev,
            [name]: value,
        }));

        setServerError('');
        setSuccessMessage('');
    }

    async function handleSubmit(e) {
        e.preventDefault();

       const validationErrors = validateRegister(values);
            setErrors(validationErrors);
            setServerError('');
            setSuccessMessage('');

if (Object.keys(validationErrors).length > 0) {
    return;
}

        setServerError('');
        setSuccessMessage('');

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        try {
            setLoading(true);

            const result = await registerUser({
                name: values.name.trim(),
                email: values.email.trim(),
                password: values.password,
            });

            const registeredUser =
                result.user || result.data?.user;

            if (registeredUser) {
                onRegisterSuccess?.(registeredUser);
            } else {
                setSuccessMessage(
                    result.message || 'Registrasi berhasil. Silakan login.'
                );
            }

            setValues({
                name: '',
                email: '',
                password: '',
                confirmPassword: '',
            });

            setErrors({});

        } catch (error) {
            setServerError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login">
            <section className="login-art">
                <Logo />

                <div className="hero">
                    <div className="hero-leaf">🌿</div>

                    <div className="bags">
                        <div className="bag chicken">🐔</div>
                        <div className="bag cow">🐄</div>
                        <div className="bag fish">🐟</div>
                    </div>

                    <div className="grass"></div>
                </div>

                <p className="tagline">
                    Pakan Berkualitas
                    <br />
                    untuk Peternakan yang Sehat
                </p>
            </section>

            <section className="login-side">
                <form
                    className="login-form"
                    onSubmit={handleSubmit}
                    noValidate
                >
                    <h1>Buat Akun</h1>
                    <p>Daftar akun baru KasirKita</p>

                    <AuthInput
                        label="Nama Lengkap"
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        placeholder="Masukkan nama lengkap"
                        icon={UserRound}
                        error={errors.name}
                        autoComplete="name"
                    />

                    <AuthInput
                        label="Email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder="Masukkan email"
                        icon={Mail}
                        error={errors.email}
                        autoComplete="email"
                    />

                    <PasswordInput
                        name="password"
                        label="Password"
                        value={values.password}
                        onChange={handleChange}
                        error={errors.password}
                        autoComplete="new-password"
                    />

                    <PasswordInput
                        name="confirmPassword"
                        label="Konfirmasi Password"
                        value={values.confirmPassword}
                        onChange={handleChange}
                        error={errors.confirmPassword}
                        autoComplete="new-password"
                    />

                    {serverError && (
                        <p
                            role="alert"
                            style={{
                                color: '#b42318',
                                fontSize: '13px',
                                marginTop: '8px'
                            }}
                        >
                            {serverError}
                        </p>
                    )}

                    {successMessage && (
                        <p
                            role="status"
                            style={{
                                color: '#16803c',
                                fontSize: '13px',
                                marginTop: '8px'
                            }}
                        >
                            {successMessage}
                        </p>
                    )}

                    <AuthButton loading={loading}>
                        DAFTAR
                    </AuthButton>

                    <small className="login-hint">
                        Sudah memiliki akun?{' '}
                        <button
                            type="button"
                            className="auth-link"
                            onClick={onLogin}
                        >
                            Masuk di sini
                        </button>
                    </small>
                </form>
            </section>
        </div>
    );
}