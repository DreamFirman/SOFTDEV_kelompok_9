
import React, { useState } from 'react';
import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import AuthInput from './AuthInput';

export default function PasswordInput({
    name = 'password',
    value,
    onChange,
    error,
    label = 'Password',
    autoComplete = 'current-password',
}) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="password-input-container">
            <AuthInput
                label={label}
                name={name}
                type={showPassword ? 'text' : 'password'}
                value={value}
                onChange={onChange}
                placeholder="Masukkan password"
                icon={LockKeyhole}
                error={error}
                autoComplete={autoComplete}
            />

            <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
            >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
        </div>
    );
}

