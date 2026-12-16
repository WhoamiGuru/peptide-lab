import {escapeHtml} from "../../modules/html.js";
import {concatenate} from "../../modules/hw1.js";

// Форма добавления/редактирования пептида.
// Кнопка «Сохранить» отправляет данные на сервер через fetch (POST / PATCH).
export class PeptideFormComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(peptide) {
        const value = (field) => escapeHtml(peptide && peptide[field] !== undefined ? peptide[field] : '');
        return (
            `
            <form id="peptide-form" class="peptide-form card shadow-sm p-4" autocomplete="off">
                <h2>${peptide && peptide.id ? 'Редактирование пептида' : 'Новый пептид'}</h2>

                <label class="form-label w-100 text-secondary">Название
                    <input class="form-control" name="peptideName" value="${value('peptideName')}">
                </label>
                <label class="form-label w-100 text-secondary">Последовательность (через дефис)
                    <input class="form-control" name="aminoAcids"
                           value="${escapeHtml(peptide && peptide.aminoAcids ? concatenate(peptide.aminoAcids, '-') : '')}">
                </label>
                <label class="form-label w-100 text-secondary">Чистота, %
                    <input class="form-control" name="purityPercent" type="number" step="0.1" value="${value('purityPercent')}">
                </label>
                <label class="form-label w-100 text-secondary">Мг во флаконе
                    <input class="form-control" name="vialMg" type="number" value="${value('vialMg')}">
                </label>
                <label class="form-label w-100 text-secondary">Цена, ₽
                    <input class="form-control" name="pricePerVial" type="number" value="${value('pricePerVial')}">
                </label>
                <label class="form-label w-100 text-secondary">Номер партии
                    <input class="form-control" name="batchCode" value="${value('batchCode')}">
                </label>
                <label class="form-label w-100 text-secondary">Картинка
                    <input class="form-control" name="src" value="${value('src')}">
                </label>
                <label class="form-label w-100 text-secondary">Описание
                    <textarea class="form-control" name="shortInfo" rows="3">${value('shortInfo')}</textarea>
                </label>
                <p id="form-message" class="form-message m-0"></p>
                <button id="peptide-save" class="btn btn-primary" type="submit">Сохранить</button>
            </form>
            `
        );
    }

    // Собираем значения полей в объект пептида
    getFormData() {
        const fields = new FormData(document.getElementById('peptide-form'));
        return {
            src: String(fields.get('src')).trim(),
            peptideName: String(fields.get('peptideName')).trim(),
            aminoAcids: String(fields.get('aminoAcids')).split('-').map((item) => item.trim()).filter(Boolean),
            purityPercent: Number(fields.get('purityPercent')),
            vialMg: Number(fields.get('vialMg')),
            pricePerVial: Number(fields.get('pricePerVial')),
            batchCode: String(fields.get('batchCode')).trim(),
            shortInfo: String(fields.get('shortInfo')).trim()
        };
    }

    showMessage(text) {
        document.getElementById('form-message').textContent = text;
    }

    render(peptide, saveListener) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(peptide));
        document.getElementById('peptide-form').addEventListener('submit', (event) => {
            event.preventDefault();
            saveListener(this.getFormData());
        });
    }
}
