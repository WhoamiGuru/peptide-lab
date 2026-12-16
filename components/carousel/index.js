import {escapeHtml} from "../../modules/html.js";

// Bootstrap-карусель с пептидами каталога
export class CarouselComponent {
    constructor(parent) {
        this.parent = parent;
        this.carousel = null;
    }

    getSlideHTML(peptide, index) {
        return (
            `
            <div class="carousel-item ${index === 0 ? 'active' : ''}">
                <div class="peptide-slide">
                    <img class="peptide-slide__img" src="${escapeHtml(peptide.src)}" alt="${escapeHtml(peptide.peptideName)}">
                    <div>
                        <span class="badge rounded-pill text-bg-primary">${peptide.purityPercent}% purity</span>
                        <h2>${escapeHtml(peptide.peptideName)}</h2>
                        <p>${escapeHtml(peptide.shortInfo)}</p>
                        <button class="btn btn-primary" data-id="${peptide.id}" type="button">Подробнее</button>
                    </div>
                </div>
            </div>
            `
        );
    }

    getHTML(peptides) {
        const indicators = peptides.map((peptide, index) => (
            `<button type="button" data-bs-target="#peptide-carousel" data-bs-slide-to="${index}"
                     class="${index === 0 ? 'active' : ''}" aria-label="Слайд ${index + 1}"></button>`
        )).join('');

        return (
            `
            <div id="peptide-carousel" class="carousel slide">
                <div class="carousel-indicators">${indicators}</div>
                <div class="carousel-inner">
                    ${peptides.map((peptide, index) => this.getSlideHTML(peptide, index)).join('')}
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#peptide-carousel" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Назад</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#peptide-carousel" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Вперёд</span>
                </button>
            </div>
            `
        );
    }

    addListeners(openListener) {
        this.parent
            .querySelectorAll('.carousel-item button[data-id]')
            .forEach((button) => button.addEventListener('click', openListener));
    }

    // Останавливает автопрокрутку перед удалением карусели из DOM
    destroy() {
        if (this.carousel) {
            this.carousel.pause();
            this.carousel.dispose();
            this.carousel = null;
        }
    }

    render(peptides, openListener) {
        this.destroy();
        this.parent.innerHTML = '';
        if (peptides.length === 0) {
            return;
        }

        this.parent.insertAdjacentHTML('beforeend', this.getHTML(peptides));
        this.addListeners(openListener);

        // карточки рисуются из JS, поэтому карусель запускаем вручную
        this.carousel = new bootstrap.Carousel(document.getElementById('peptide-carousel'), {
            interval: 4000,
            ride: 'carousel'
        });
    }
}
