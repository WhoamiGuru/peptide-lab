// Работа с API через XMLHttpRequest (ЛР5). Результат возвращается в callback(data, status).
class Ajax {
    get(url, callback) {
        this._send('GET', url, undefined, callback);
    }

    post(url, data, callback) {
        this._send('POST', url, data, callback);
    }

    patch(url, data, callback) {
        this._send('PATCH', url, data, callback);
    }

    delete(url, callback) {
        this._send('DELETE', url, undefined, callback);
    }

    _send(method, url, data, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open(method, url);

        if (data !== undefined) {
            xhr.setRequestHeader('Content-Type', 'application/json');
        }

        xhr.onreadystatechange = () => {
            if (xhr.readyState === 4) {
                this._handleResponse(xhr, callback);
            }
        };

        xhr.send(data !== undefined ? JSON.stringify(data) : null);
    }

    // status === 0 — запрос не дошёл до сервера (сервер выключен или CORS)
    _handleResponse(xhr, callback) {
        try {
            const data = xhr.responseText ? JSON.parse(xhr.responseText) : null;
            callback(data, xhr.status);
        } catch (e) {
            console.error('Ошибка парсинга JSON:', e);
            callback(null, xhr.status);
        }
    }
}

export const ajax = new Ajax();
