import {escapeHtml} from "../../modules/html.js";

// Подробная информация о пептиде (страница «Подробнее»)
export class PeptideDetailsComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(peptide) {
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
                        <tr><th>Последовательность</th><td>${escapeHtml(peptide.aminoAcids.join('-'))}</td></tr>
                        <tr><th>Длина цепи</th><td>${peptide.aminoAcids.length} аминокислотных остатков</td></tr>
                        <tr><th>Содержимое флакона</th><td>${peptide.vialMg} мг</td></tr>
                        <tr><th>Номер партии</th><td>${escapeHtml(peptide.batchCode)}</td></tr>
                        <tr><th>Цена</th><td>${peptide.pricePerVial} ₽</td></tr>
                    </table>
                    <p class="text-secondary small mt-3 mb-0">Только для научных исследований (Research Use Only).</p>
                </div>
            </div>
            </section>
            `
        );
    }

    render(peptide) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(peptide));
    }
}
