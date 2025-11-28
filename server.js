// modules =================================================
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { url } = require('./config/db');

const app = express();
const port = 4000;

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/api/students', require('./app/routes/students'));
app.use('/api/groups', require('./app/routes/groups'));

// статичні файли (для фронтенду)
app.use(express.static('public'));

// підключення до MongoDB
mongoose.connect(url)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err.message));

// тестовий маршрут
app.get('/', (req, res) => res.send('Welcome to Tutorialspoint!'));

// запуск сервера
app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
