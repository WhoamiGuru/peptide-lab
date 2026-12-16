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
            <form id="peptide-form" class="peptide-form" autocomplete="off">
                <h2>${peptide && peptide.id ? 'Редактирование пептида' : 'Новый пептид'}</h2>

                <label>Название
                    <input class="filter-input" name="peptideName" value="${value('peptideName')}">
                </label>
                <label>Последовательность (через дефис)
                    <input class="filter-input" name="aminoAcids"
                           value="${escapeHtml(peptide && peptide.aminoAcids ? concatenate(peptide.aminoAcids, '-') : '')}">
                </label>
                <label>Чистота, %
                    <input class="filter-input" name="purityPercent" type="number" step="0.1" value="${value('purityPercent')}">
                </label>
                <label>Мг во флаконе
                    <input class="filter-input" name="vialMg" type="number" value="${value('vialMg')}">
                </label>
                <label>Цена, ₽
                    <input class="filter-input" name="pricePerVial" type="number" value="${value('pricePerVial')}">
                </label>
                <label>Номер партии
                    <input class="filter-input" name="batchCode" value="${value('batchCode')}">
                </label>
                <label>Картинка
                    <input class="filter-input" name="src" value="${value('src')}">
                </label>
                <label>Описание
                    <textarea class="filter-input" name="shortInfo" rows="3">${value('shortInfo')}</textarea>
                </label>
            </form>
            `
        );
    }

    render(peptide) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(peptide));
    }
}
