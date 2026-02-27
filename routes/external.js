const express = require('express');
const router = express.Router();
const { protegerRuta } = require('../middleware/authMiddlewareNEW');

/**
 * GET /api/external/rates
 * Obtiene tipos de cambio desde una API externa (uso en minería: precios, conversión moneda).
 * Requiere autenticación JWT.
 * API usada: ExchangeRate-API (sin clave en plan gratuito para USD).
 */
router.get('/rates', protegerRuta, async (req, res, next) => {
    try {
        const base = (req.query.base || 'USD').toUpperCase();
        const url = `https://api.exchangerate-api.com/v4/latest/${base}`;

        const response = await fetch(url);
        if (!response.ok) {
            return res.status(502).json({
                error: 'API externa no disponible',
                mensaje: 'No se pudo obtener los tipos de cambio. Intenta más tarde.'
            });
        }

        const data = await response.json();
        res.json({
            mensaje: 'Tipos de cambio obtenidos correctamente',
            base: data.base,
            date: data.date,
            rates: data.rates
        });
    } catch (error) {
        next(error);
    }
});

/**
 * GET /api/external/convert
 * Convierte un monto de una moneda a otra usando tipos de cambio externos.
 * Query: from, to, amount (ej: ?from=USD&to=CLP&amount=100)
 */
router.get('/convert', protegerRuta, async (req, res, next) => {
    try {
        const from = (req.query.from || 'USD').toUpperCase();
        const to = (req.query.to || 'CLP').toUpperCase();
        const amount = parseFloat(req.query.amount) || 1;

        const url = `https://api.exchangerate-api.com/v4/latest/${from}`;
        const response = await fetch(url);
        if (!response.ok) {
            return res.status(502).json({
                error: 'API externa no disponible',
                mensaje: 'No se pudo obtener la conversión.'
            });
        }

        const data = await response.json();
        const rate = data.rates[to];
        if (rate === undefined) {
            return res.status(400).json({
                error: 'Moneda no soportada',
                mensaje: `La moneda ${to} no está disponible.`
            });
        }

        const result = (amount * rate);
        res.json({
            mensaje: 'Conversión realizada',
            from,
            to,
            amount,
            rate,
            result: Math.round(result * 100) / 100
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
