import {escapeHtml} from "../../modules/html.js";

// Подробная информация о пептиде (страница «Подробнее»)
export class PeptideDetailsComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(peptide) {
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
                        <tr><th>Последовательность</th><td>${escapeHtml(peptide.aminoAcids.join('-'))}</td></tr>
                        <tr><th>Длина цепи</th><td>${peptide.aminoAcids.length} аминокислотных остатков</td></tr>
                        <tr><th>Содержимое флакона</th><td>${peptide.vialMg} мг</td></tr>
                        <tr><th>Номер партии</th><td>${escapeHtml(peptide.batchCode)}</td></tr>
                        <tr><th>Цена</th><td>${peptide.pricePerVial} ₽</td></tr>
                    </table>
                    <p class="ruo">Только для научных исследований (Research Use Only).</p>
                </div>
            </section>
            `
        );
    }

    render(peptide) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(peptide));
    }
}
