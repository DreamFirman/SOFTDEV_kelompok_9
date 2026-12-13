
import React from 'react';
import { LoaderCircle } from 'lucide-react';

export default function AuthButton({
    children,
    loading = false,
    disabled = false,
    type = 'submit',
}) {
    return (
        <button
            type={type}
            className="primary full auth-button"
            disabled={disabled || loading}
        >
            {loading ? (
                <>
                    <LoaderCircle size={18} className="auth-spinner" />
                    Memproses...
                </>
            ) : (
                children
            )}
        </button>
    );
}
