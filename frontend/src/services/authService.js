import API_BASE_URL from './api';

const AUTH_ENDPOINTS = {
    register: '/api/auth/register',
    login: '/api/auth/login',
    me: '/api/auth/me',
    logout: '/api/auth/logout'
};

async function request(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        credentials: 'include',
        headers: {
            ...(options.body ? {
                'Content-Type': 'application/json'
            } : {}),
            ...options.headers
        }
    });

    const responseText = await response.text();

    let result = {};

    try {
        result = responseText ? JSON.parse(responseText) : {};
    } catch {
        result = {
            message: 'Respons server tidak dapat dibaca.'
        };
    }

    if (!response.ok) {
        throw new Error(
            result.message || `Permintaan gagal (${response.status}).`
        );
    }

    return result;
}

export async function registerUser({ name, email, password }) {
    return request(AUTH_ENDPOINTS.register, {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
    });
}

export async function loginUser({ email, password }) {
    return request(AUTH_ENDPOINTS.login, {
        method: 'POST',
        body: JSON.stringify({ email, password })
    });
}

export async function getCurrentUser() {
    return request(AUTH_ENDPOINTS.me);
}

export async function logoutUser() {
    return request(AUTH_ENDPOINTS.logout, {
        method: 'POST'
    });
}
