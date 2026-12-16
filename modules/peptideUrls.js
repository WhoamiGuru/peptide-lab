// Все адреса API в одном месте.
// baseUrl пустой: запросы идут на тот же адрес, откуда загружена страница.
// В режиме разработки Vite проксирует /peptides на бэкенд (см. vite.config.js),
// в продакшене фронтенд раздаётся самим бэкендом — CORS не нужен.
class PeptideUrls {
    constructor() {
        this.baseUrl = '';
    }

    getPeptides(peptideName = '') {
        const query = peptideName ? `?peptideName=${encodeURIComponent(peptideName)}` : '';
        return `${this.baseUrl}/peptides${query}`;
    }

    getPeptideById(id) {
        return `${this.baseUrl}/peptides/${id}`;
    }

    createPeptide() {
        return `${this.baseUrl}/peptides`;
    }

    removePeptideById(id) {
        return `${this.baseUrl}/peptides/${id}`;
    }

    updatePeptideById(id) {
        return `${this.baseUrl}/peptides/${id}`;
    }
}

export const peptideUrls = new PeptideUrls();
