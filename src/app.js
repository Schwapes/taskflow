const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/tasks');

const app = express();

// Gelen isteklerin body kısmındaki JSON'u okuyabilmek için
app.use(express.json());

// Her isteği konsola kaydet
app.use(logger);

// /tasks ile başlayan tüm istekler routes/tasks.js dosyasına gider
app.use('/tasks', taskRoutes);

module.exports = app;
