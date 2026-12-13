
import React from 'react';

export default function AuthInput({
    label,
    type = 'text',
    name,
    value,
    onChange,
    placeholder,
    icon: Icon,
    error,
    autoComplete,
}) {
    return (
        <div className="auth-field">
            <label htmlFor={name}>{label}</label>

            <div className={`auth-input-wrapper ${error ? 'has-error' : ''}`}>
                {Icon && <Icon size={18} />}

                <input
                    id={name}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${name}-error` : undefined}
                    required
                />
            </div>

            {error && (
                <small id={`${name}-error`} className="auth-error">
                    {error}
                </small>
            )}
        </div>
    );
}
