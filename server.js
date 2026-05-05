const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const dnsRoutes = require('./routes/dnsRoutes');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middleware/errorHandler');
const { corsMiddleware, allowedOrigins } = require('./middleware/corsMiddleware');

const app = express();

// ── CORS must be the VERY FIRST middleware ──────────────────
app.use(corsMiddleware);
app.options('*', corsMiddleware);

// ── Body parsers ────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── API Routes ───────────────────────────────────────────────
app.use('/api/dns', dnsRoutes);
app.use('/api/auth', authRoutes);

// ── CORS debug route (remove in production) ──────────────────
app.get('/api/cors-check', (req, res) => {
  res.json({
    message: '✅ CORS is working correctly',
    yourOrigin: req.headers.origin || 'no origin (same-server or Postman)',
    allowedOrigins,
    method: req.method,
    timestamp: new Date().toISOString(),
  });
});

// ── Serve React frontend in production ───────────────────────
app.use(express.static(path.join(__dirname, '../client/build')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
});

// ── Global Error Handler (must be last) ─────────────────────
app.use(errorHandler);

// ── MongoDB + Server Start ───────────────────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/dns_manager';
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`🔒 CORS allowed origins: ${allowedOrigins.join(', ')}`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

module.exports = app;
