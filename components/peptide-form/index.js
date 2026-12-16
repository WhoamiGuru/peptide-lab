import {escapeHtml} from "../../modules/html.js";
import {concatenate} from "../../modules/hw1.js";

// Форма добавления/редактирования пептида.
// Поля работают, но кнопки «Сохранить» пока нет — она появится в ЛР6 (fetch).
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
            </form>
            `
        );
    }

    render(peptide) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(peptide));
    }
}
