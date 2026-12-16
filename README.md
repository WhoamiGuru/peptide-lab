# ЛР4. REST API каталога пептидов (Express.js)

Группа ИБМ3-54Б. Тема — исследовательские пептиды: «услуга» — пептид (каталог), «заявка» — заказ пептидов.

## Запуск

```bash
npm install
npm run start   # http://localhost:3000
```

## Методы

| Метод | URL | Описание | Успех | Ошибки |
|-------|-----|----------|-------|--------|
| GET | `/peptides` | список; фильтр `?peptideName=BPC` | 200 | — |
| GET | `/peptides/:peptideName` | пептид по названию | 200 | 404 |
| POST | `/peptides` | добавить (JSON-тело) | 201 | 400 |
| PATCH | `/peptides/:id` | изменить поля | 200 | 404 |
| DELETE | `/peptides/:id` | удалить | 204 | 404 |

Пример тела для POST и коллекция запросов: `postman/peptides.postman_collection.json`
(импортируется в Postman / Insomnia).

Данные хранятся в `src/data/peptides.json`.
Архитектура: `routes` → `controllers` → `services` → файл данных.
