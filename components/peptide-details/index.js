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
            <section class="peptide-details card shadow-sm p-4">
                <div class="row g-4">
                <div class="col-md-5 peptide-details__media">
                    <img class="img-fluid rounded-4 peptide-details__img" src="${escapeHtml(peptide.src)}" alt="${escapeHtml(peptide.peptideName)}">
                </div>
                <div class="col-md-7 peptide-details__info">
                    <span class="badge rounded-pill text-bg-primary">${peptide.purityPercent}% purity</span>
                    <h2>${escapeHtml(peptide.peptideName)}</h2>
                    <p>${escapeHtml(peptide.shortInfo)}</p>
                    <table class="table align-middle my-3">
                        <tr><th>Последовательность</th><td>${escapeHtml(concatenate(peptide.aminoAcids, '-'))}</td></tr>
                        <tr><th>Длина цепи</th><td>${peptide.aminoAcids.length} аминокислотных остатков</td></tr>
                        <tr><th>Уникальных остатков</th><td>${new Set(peptide.aminoAcids).size}</td></tr>
                        <tr><th>Повторяющихся остатков</th><td>${countIdentic(peptide.aminoAcids)}</td></tr>
                        <tr><th>Код (1 буква, RLE)</th><td>${escapeHtml(rle(toOneLetter(peptide.aminoAcids)))}</td></tr>
                        <tr><th>Содержимое флакона</th><td>${peptide.vialMg} мг</td></tr>
                        <tr><th>Номер партии</th><td>${escapeHtml(peptide.batchCode)}</td></tr>
                        <tr><th>Цена</th><td>${peptide.pricePerVial} ₽</td></tr>
                    </table>
                    <div class="compare d-flex flex-wrap align-items-center gap-2 my-3">
                        <label class="form-label m-0 text-secondary" for="compare-select">Сравнить последовательность с:</label>
                        <select id="compare-select" class="form-select w-auto">
                            ${others.map((item) => `<option value="${item.id}">${escapeHtml(item.peptideName)}</option>`).join('')}
                        </select>
                        <button id="compare-button" class="btn btn-primary" type="button">Сравнить</button>
                        <p id="compare-result" class="w-100 m-0 fw-semibold text-primary"></p>
                    </div>
                    <button id="peptide-edit" class="btn btn-outline-primary" type="button">Редактировать</button>
                    <p class="text-secondary small mt-3 mb-0">Только для научных исследований (Research Use Only).</p>
                </div>
            </div>
            </section>
            `
        );
    }

    render(peptide, others, compareListener, editListener) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(peptide, others));
        document
            .getElementById('compare-button')
            .addEventListener('click', () => {
                compareListener(document.getElementById('compare-select').value);
            });
        document
            .getElementById('peptide-edit')
            .addEventListener('click', editListener);
    }
}
