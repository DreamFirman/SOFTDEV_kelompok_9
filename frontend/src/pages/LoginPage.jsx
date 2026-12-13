
import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import Logo from '../components/Logo';
import AuthInput from '../components/auth/AuthInput';
import PasswordInput from '../components/auth/PasswordInput';
import AuthButton from '../components/auth/AuthButton';
import { validateLogin } from '../utils/authValidation';

export default function LoginPage({ onRegister }) {
    const [values, setValues] = useState({
        email: '',
        password: '',
    });

    const [errors, setErrors] = useState({});

    function handleChange(e) {
        const { name, value } = e.target;

        setValues((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        const validationErrors = validateLogin(values);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        // Autentikasi backend akan diintegrasikan setelah API tersedia.
        alert('Validasi login berhasil. Autentikasi backend belum tersedia.');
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
                <form className="login-form" onSubmit={handleSubmit} noValidate>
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
                    />

                    <AuthButton>LOGIN</AuthButton>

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
