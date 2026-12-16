import {escapeHtml} from "../../modules/html.js";
import {concatenate, countIdentic, rle} from "../../modules/hw1.js";
import {toOneLetter} from "../../modules/aminoAcids.js";

// Подробная информация о пептиде (страница «Подробнее»)
export class PeptideDetailsComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(peptide, others = []) {
        return (
            `
            <section class="peptide-details">
                <div class="peptide-details__media">
                    <img class="peptide-details__img" src="${escapeHtml(peptide.src)}" alt="${escapeHtml(peptide.peptideName)}">
                </div>
                <div class="peptide-details__info">
                    <span class="badge-purity">${peptide.purityPercent}% purity</span>
                    <h2>${escapeHtml(peptide.peptideName)}</h2>
                    <p>${escapeHtml(peptide.shortInfo)}</p>
                    <table class="info-table">
                        <tr><th>Последовательность</th><td>${escapeHtml(concatenate(peptide.aminoAcids, '-'))}</td></tr>
                        <tr><th>Длина цепи</th><td>${peptide.aminoAcids.length} аминокислотных остатков</td></tr>
                        <tr><th>Уникальных остатков</th><td>${new Set(peptide.aminoAcids).size}</td></tr>
                        <tr><th>Повторяющихся остатков</th><td>${countIdentic(peptide.aminoAcids)}</td></tr>
                        <tr><th>Код (1 буква, RLE)</th><td>${escapeHtml(rle(toOneLetter(peptide.aminoAcids)))}</td></tr>
                        <tr><th>Содержимое флакона</th><td>${peptide.vialMg} мг</td></tr>
                        <tr><th>Номер партии</th><td>${escapeHtml(peptide.batchCode)}</td></tr>
                        <tr><th>Цена</th><td>${peptide.pricePerVial} ₽</td></tr>
                    </table>
                    <div class="compare">
                        <label for="compare-select">Сравнить последовательность с:</label>
                        <select id="compare-select" class="filter-input">
                            ${others.map((item) => `<option value="${item.id}">${escapeHtml(item.peptideName)}</option>`).join('')}
                        </select>
                        <button id="compare-button" class="btn-main" type="button">Сравнить</button>
                        <p id="compare-result" class="compare__result"></p>
                    </div>
                    <p class="ruo">Только для научных исследований (Research Use Only).</p>
                </div>
            </section>
            `
        );
    }

    render(peptide, others, compareListener) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(peptide, others));
        document
            .getElementById('compare-button')
            .addEventListener('click', () => {
                compareListener(document.getElementById('compare-select').value);
            });
    }
}
