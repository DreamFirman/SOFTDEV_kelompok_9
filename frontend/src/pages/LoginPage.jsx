import React, { useState } from 'react';
import { Mail } from 'lucide-react';

import Logo from '../components/Logo';
import AuthInput from '../components/auth/AuthInput';
import PasswordInput from '../components/auth/PasswordInput';
import AuthButton from '../components/auth/AuthButton';

import { validateLogin } from '../utils/authValidation';
import { loginUser } from '../services/authService';

export default function LoginPage({
    onRegister,
    onLoginSuccess
}) {
    const [values, setValues] = useState({
        email: '',
        password: '',
    });

    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState('');
    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;

        setValues((prev) => ({
            ...prev,
            [name]: value,
        }));

        setServerError('');
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const validationErrors = validateLogin(values);
        setErrors(validationErrors);
        setServerError('');

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        try {
            setLoading(true);

            const result = await loginUser({
                email: values.email.trim(),
                password: values.password,
            });

            const authenticatedUser =
                result.user || result.data?.user;

            if (!authenticatedUser) {
                throw new Error(
                    result.message ||
                    'Data pengguna tidak ditemukan dalam respons server.'
                );
            }

            onLoginSuccess?.(authenticatedUser);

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
                    <h1>Login</h1>
                    <p>Masuk ke akun KasirKita</p>

                    <AuthInput
                        label="Email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder="Masukkan email"
                        icon={Mail}
                        error={errors.email}
                        autoComplete="username"
                    />

                    <PasswordInput
                        name="password"
                        value={values.password}
                        onChange={handleChange}
                        error={errors.password}
                        autoComplete="current-password"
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

                    <AuthButton loading={loading}>
                        LOGIN
                    </AuthButton>

                    <small className="login-hint">
                        Belum memiliki akun?{' '}
                        <button
                            type="button"
                            className="auth-link"
                            onClick={onRegister}
                        >
                            Daftar di sini
                        </button>
                    </small>
                </form>
            </section>
        </div>
    );
}