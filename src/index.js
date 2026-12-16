const express = require('express');
const path = require('path');
const peptidesRouter = require('./routes/peptides');
const peptidesService = require('./services/peptidesService');

const app = express();
const PORT = process.env.PORT || 3000;

// Файл с данными (хранилище вместо базы данных)
const DATA_FILE_PATH = path.join(__dirname, 'data/peptides.json');
peptidesService.init(DATA_FILE_PATH);

// 1. Парсинг JSON в теле запроса
app.use(express.json());

// 2. Логирование запросов
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// 3. Маршруты API
app.use('/peptides', peptidesRouter);

// 4. Статика: собранный фронтенд (ЛР6) раздаётся из папки public, если она есть
app.use(express.static(path.join(__dirname, '..', 'public')));

// 5. 404 для неизвестных маршрутов
app.use((req, res) => {
    res.status(404).json({error: 'Маршрут не найден'});
});

// 6. Обработчик ошибок (всегда последний)
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({error: 'Внутренняя ошибка сервера'});
});

app.listen(PORT, () => {
    console.log(`Сервер запущен по адресу http://localhost:${PORT}`);
});
