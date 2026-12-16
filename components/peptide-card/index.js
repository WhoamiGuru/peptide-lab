import {escapeHtml} from "../../modules/html.js";

// Карточка пептида в списке
export class PeptideCardComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(peptide) {
        return (
            `
            <article class="peptide-card" id="peptide-card-${peptide.id}">
                <img class="peptide-card__img" src="${escapeHtml(peptide.src)}" alt="${escapeHtml(peptide.peptideName)}">
                <div class="peptide-card__body">
                    <span class="badge-purity">${peptide.purityPercent}% purity</span>
                    <h5 class="peptide-card__title">${escapeHtml(peptide.peptideName)}</h5>
                    <p class="peptide-card__info">${escapeHtml(peptide.shortInfo)}</p>
                    <div class="peptide-card__price">${peptide.pricePerVial} ₽ <small>/ ${peptide.vialMg} мг</small></div>
                    <div class="peptide-card__actions">
                        <button class="btn-main" id="peptide-open-${peptide.id}" data-id="${peptide.id}" type="button">Подробнее</button>
                        <button class="btn-main btn-main--danger" id="peptide-remove-${peptide.id}" data-id="${peptide.id}" type="button">Удалить</button>
                    </div>
                </div>
            </article>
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
