import {escapeHtml} from "../../modules/html.js";

// Карточка пептида в списке
export class PeptideCardComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(peptide) {
        return (
            `
            <div class="col">
            <article class="card peptide-card h-100" id="peptide-card-${peptide.id}">
                <img class="card-img-top peptide-card__img" src="${escapeHtml(peptide.src)}" alt="${escapeHtml(peptide.peptideName)}">
                <div class="card-body d-flex flex-column">
                    <span class="badge rounded-pill text-bg-primary align-self-start">${peptide.purityPercent}% purity</span>
                    <h5 class="card-title mt-2">${escapeHtml(peptide.peptideName)}</h5>
                    <p class="card-text text-secondary">${escapeHtml(peptide.shortInfo)}</p>
                    <div class="fs-5 fw-bold mb-3">${peptide.pricePerVial} ₽ <small class="text-secondary fw-normal fs-6">/ ${peptide.vialMg} мг</small></div>
                    <div class="d-flex gap-2 mt-auto">
                        <button class="btn btn-primary" id="peptide-open-${peptide.id}" data-id="${peptide.id}" type="button">Подробнее</button>
                        <button class="btn btn-outline-danger" id="peptide-remove-${peptide.id}" data-id="${peptide.id}" type="button">Удалить</button>
                    </div>
                </div>
            </article>
            </div>
            `
        );
    }

    addListeners(peptide, openListener, removeListener) {
        document
            .getElementById(`peptide-open-${peptide.id}`)
            .addEventListener('click', openListener);
        document
            .getElementById(`peptide-remove-${peptide.id}`)
            .addEventListener('click', removeListener);
    }

    render(peptide, openListener, removeListener) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(peptide));
        this.addListeners(peptide, openListener, removeListener);
    }
}
