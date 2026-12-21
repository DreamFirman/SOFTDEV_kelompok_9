jest.mock('../config/database', () => ({
    execute: jest.fn(),
    query: jest.fn()
}));

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'kasirkita-test-secret-should-never-be-used-in-production-48bytes';
process.env.JWT_EXPIRES_IN = '1h';
process.env.JWT_COOKIE_NAME = 'kasirkita_token';
process.env.JWT_COOKIE_MAX_AGE_SECONDS = '3600';
process.env.COOKIE_SECURE = 'false';
process.env.COOKIE_SAME_SITE = 'lax';
process.env.FRONTEND_ORIGINS = 'http://localhost:5173';

const request = require('supertest');
const bcrypt = require('bcrypt');
const db = require('../config/database');
const app = require('../server');

const state = {
    users: new Map(),
    nextId: 1
};

function resetState() {
    state.users.clear();
    state.nextId = 1;
    db.execute.mockReset();
    db.execute.mockImplementation(async (sql, params = []) => {
        if (sql.includes('SELECT id_user FROM users WHERE email')) {
            const found = [...state.users.values()].find((user) => user.email === params[0]);
            return [found ? [{ id_user: found.id_user }] : [], []];
        }

        if (sql.includes('SELECT id_role, nama_role FROM roles')) {
            return [[{ id_role: 2, nama_role: 'Kasir' }], []];
        }

        if (sql.includes('INSERT INTO users')) {
            const [nama, email, password_hash, id_role] = params;
            const user = {
                id_user: state.nextId++,
                nama,
                email,
                password_hash,
                id_role,
                nama_role: id_role === 1 ? 'Administrator' : 'Kasir'
            };
            state.users.set(email, user);
            return [{ insertId: user.id_user, affectedRows: 1 }, []];
        }

        if (sql.includes('FROM users AS u') && sql.includes('WHERE u.email')) {
            const found = state.users.get(params[0]);
            if (!found) return [[], []];
            return [[{ ...found }], []];
        }

        if (sql.includes('FROM users AS u') && sql.includes('WHERE u.id_user')) {
            const found = [...state.users.values()].find((user) => user.id_user === Number(params[0]));
            return [found ? [{ ...found }] : [], []];
        }

        throw new Error(`Query tidak dikenali pada mock test: ${sql}`);
    });
}

async function seedUser({ email = 'kasir@example.com', password = 'Password123', roleId = 2 } = {}) {
    const password_hash = await bcrypt.hash(password, 4);
    const user = {
        id_user: state.nextId++,
        nama: 'Kasir Uji',
        email,
        password_hash,
        id_role: roleId,
        nama_role: roleId === 1 ? 'Administrator' : 'Kasir'
    };
    state.users.set(email, user);
    return user;
}

beforeEach(() => resetState());

describe('Auth API integration tests (MySQL adapter mocked)', () => {
    test('registrasi valid mengembalikan HTTP 201, role Kasir, dan cookie HttpOnly', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({ name: 'Pelanggan Uji', email: 'NEW@EXAMPLE.COM', password: 'Password123' });

        expect(response.status).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.user.email).toBe('new@example.com');
        expect(response.body.user.role).toBe('Kasir');
        expect(response.body.user).not.toHaveProperty('password_hash');
        expect(response.headers['set-cookie'][0]).toMatch(/HttpOnly/i);
        expect(response.headers['set-cookie'][0]).toMatch(/SameSite=lax/i);
    });

    test('email duplikat ditolak dengan HTTP 409', async () => {
        await seedUser();
        const response = await request(app)
            .post('/api/auth/register')
            .send({ name: 'Pelanggan Baru', email: 'kasir@example.com', password: 'Password123' });

        expect(response.status).toBe(409);
        expect(response.body.message).toMatch(/sudah terdaftar/i);
    });

    test('login valid menghasilkan HTTP 200 dan sesi dapat dibaca melalui /me', async () => {
        await seedUser();
        const agent = request.agent(app);
        const loginResponse = await agent
            .post('/api/auth/login')
            .send({ email: 'kasir@example.com', password: 'Password123' });

        expect(loginResponse.status).toBe(200);
        expect(loginResponse.body.user.role).toBe('Kasir');
        expect(loginResponse.headers['set-cookie'][0]).toMatch(/HttpOnly/i);

        const meResponse = await agent.get('/api/auth/me');
        expect(meResponse.status).toBe(200);
        expect(meResponse.body.user.email).toBe('kasir@example.com');
    });

    test('password salah ditolak dengan HTTP 401', async () => {
        await seedUser();
        const response = await request(app)
            .post('/api/auth/login')
            .send({ email: 'kasir@example.com', password: 'WrongPassword123' });

        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/email atau password salah/i);
    });

    test('akses /me tanpa token ditolak dengan HTTP 401', async () => {
        const response = await request(app).get('/api/auth/me');
        expect(response.status).toBe(401);
        expect(response.body.message).toMatch(/autentikasi diperlukan/i);
    });

    test('role Kasir ditolak dari endpoint Administrator dengan HTTP 403', async () => {
        await seedUser();
        const agent = request.agent(app);
        await agent.post('/api/auth/login')
            .send({ email: 'kasir@example.com', password: 'Password123' })
            .expect(200);

        const response = await agent.get('/api/auth/admin-check');
        expect(response.status).toBe(403);
    });

    test('registrasi dengan input invalid ditolak dengan HTTP 400', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({ name: 'AB', email: 'not-an-email', password: 'short' });

        expect(response.status).toBe(400);
        expect(response.body.errors).toHaveProperty('name');
        expect(response.body.errors).toHaveProperty('email');
        expect(response.body.errors).toHaveProperty('password');
    });

    test('request browser dari origin yang tidak diizinkan ditolak dengan HTTP 403', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .set('Origin', 'https://attacker.example')
            .send({ email: 'kasir@example.com', password: 'Password123' });

        expect(response.status).toBe(403);
    });

    test('Administrator diizinkan mengakses endpoint admin-check dengan HTTP 200', async () => {
        await seedUser({ email: 'admin@example.com', password: 'AdminPassword123', roleId: 1 });
        const agent = request.agent(app);
        await agent.post('/api/auth/login')
            .send({ email: 'admin@example.com', password: 'AdminPassword123' })
            .expect(200);

        const response = await agent.get('/api/auth/admin-check');
        expect(response.status).toBe(200);
        expect(response.body.user.role).toBe('Administrator');
    });

    test('logout menghapus cookie dan sesi berikutnya ditolak dengan HTTP 401', async () => {
        await seedUser();
        const agent = request.agent(app);
        await agent.post('/api/auth/login')
            .send({ email: 'kasir@example.com', password: 'Password123' })
            .expect(200);

        const logoutResponse = await agent.post('/api/auth/logout');
        expect(logoutResponse.status).toBe(200);
        expect(logoutResponse.headers['set-cookie'][0]).toMatch(/Max-Age=0/i);

        const meResponse = await agent.get('/api/auth/me');
        expect(meResponse.status).toBe(401);
    });

});
