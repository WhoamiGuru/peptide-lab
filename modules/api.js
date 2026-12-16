import {peptideUrls} from "./peptideUrls.js";

// Ошибка запроса: хранит HTTP-статус (0 — сервер недоступен)
export class ApiError extends Error {
    constructor(message, status) {
        super(message);
        this.status = status;
    }
}

// Общая функция запроса на fetch. Возвращает промис с распарсенным JSON.
async function request(method, url, data) {
    const options = {method};

    if (data !== undefined) {
        options.headers = {'Content-Type': 'application/json'};
        options.body = JSON.stringify(data);
    }

    let response;
    try {
        response = await fetch(url, options);
    } catch (error) {
        // сеть недоступна / сервер выключен
        throw new ApiError('Сервер недоступен', 0);
    }

    // 204 No Content — тела нет
    const body = response.status === 204 ? null : await response.json().catch(() => null);

    if (!response.ok) {
        throw new ApiError((body && body.error) || 'Ошибка запроса', response.status);
    }

    return body;
}

export const api = {
    getPeptides: (peptideName) => request('GET', peptideUrls.getPeptides(peptideName)),
    getPeptideById: (id) => request('GET', peptideUrls.getPeptideById(id)),
    createPeptide: (data) => request('POST', peptideUrls.createPeptide(), data),
    updatePeptide: (id, data) => request('PATCH', peptideUrls.updatePeptideById(id), data),
    removePeptide: (id) => request('DELETE', peptideUrls.removePeptideById(id))
};
