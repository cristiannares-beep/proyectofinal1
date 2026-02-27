const request = require('supertest');

process.env.JWT_SECRET = 'test-secret';
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mineria_test';

let app;

beforeAll(() => {
    app = require('../app.js');
});

afterAll(async () => {
    const mongoose = require('mongoose');
    await mongoose.connection.close();
});

describe('Seguridad: rutas protegidas', () => {
    test('GET /api/tasks sin token retorna 401', async () => {
        const res = await request(app)
            .get('/api/tasks')
            .expect(401);
        expect(res.body.error).toBeDefined();
        expect(res.body.mensaje).toMatch(/Token|autorizado/i);
    });

    test('POST /api/tasks sin token retorna 401', async () => {
        const res = await request(app)
            .post('/api/tasks')
            .send({ title: 'Tarea' })
            .expect(401);
        expect(res.body.error).toBeDefined();
    });

    test('GET /api/tasks con token inválido retorna 401', async () => {
        const res = await request(app)
            .get('/api/tasks')
            .set('Authorization', 'Bearer token-invalido')
            .expect(401);
        expect(res.body.error).toBeDefined();
    });

    test('GET /api/users sin token retorna 401', async () => {
        const res = await request(app)
            .get('/api/users')
            .expect(401);
        expect(res.body.error).toBeDefined();
    });
});
