const express = require('express');
const cookies = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cookies());
// ?\
const authRoutes = require('./routes/auth.routes');

app.use('/api/auth', authRoutes);

module.exports = app;