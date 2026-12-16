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

// CORS: фронтенд ЛР5 работает на другом порту (5500) и обращается к этому API
app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin && /^http:\/\/(localhost|127\.0\.0\.1):5500$/.test(origin)) {
        res.set({
            'Access-Control-Allow-Origin': origin,
            'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE',
            'Access-Control-Allow-Headers': 'Content-Type'
        });
        if (req.method === 'OPTIONS') {
            return res.sendStatus(204);
        }
    }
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
