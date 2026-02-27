const request = require('supertest');
const mongoose = require('mongoose');

process.env.JWT_SECRET = 'test-secret';
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mineria_test';

let app;

beforeAll(async () => {
    app = require('../app.js');
    await mongoose.connect(process.env.MONGODB_URI).catch(() => {});
});

afterAll(async () => {
    await mongoose.connection.close();
});

describe('Auth API', () => {
    const usuarioTest = {
        username: 'testuser' + Date.now(),
        email: 'test' + Date.now() + '@test.com',
        password: 'password123'
    };

    test('POST /api/auth/register - campos vacíos retorna 400', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({})
            .expect(400);
        expect(res.body.error).toBeDefined();
        expect(res.body.mensaje).toMatch(/obligatorio|incompletos/i);
    });

    test('POST /api/auth/register - registro exitoso retorna 201 y token', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send(usuarioTest)
            .expect(201);
        expect(res.body.token).toBeDefined();
        expect(res.body.user).toBeDefined();
        expect(res.body.user.email).toBe(usuarioTest.email);
        expect(res.body.user.username).toBe(usuarioTest.username);
    });

    test('POST /api/auth/login - credenciales inválidas retorna 401', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({ email: 'noexiste@test.com', password: 'wrong' })
            .expect(401);
        expect(res.body.error).toMatch(/inválidas|Credenciales/i);
    });

    test('POST /api/auth/login - login exitoso retorna token', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({ email: usuarioTest.email, password: usuarioTest.password })
            .expect(200);
        expect(res.body.token).toBeDefined();
        expect(res.body.user.email).toBe(usuarioTest.email);
    });
});
