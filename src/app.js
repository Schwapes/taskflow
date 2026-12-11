const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/tasks');
const reportRoutes = require('./routes/reports');

const app = express();

// Gelen isteklerin body kısmındaki JSON'u okuyabilmek için
app.use(express.json());

// Her isteği konsola kaydet
app.use(logger);

// /tasks ile başlayan tüm istekler routes/tasks.js dosyasına gider
app.use('/tasks', taskRoutes);

// /reports ile başlayan istekler routes/reports.js dosyasına gider
app.use('/reports', reportRoutes);

module.exports = app;
