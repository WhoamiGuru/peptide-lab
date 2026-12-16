import {HeaderComponent} from "../../components/header/index.js";
import {FilterBarComponent} from "../../components/filter-bar/index.js";
import {PeptideCardComponent} from "../../components/peptide-card/index.js";
import {CarouselComponent} from "../../components/carousel/index.js";
import {PeptidePage} from "../peptide/index.js";
import {peptideStore} from "../../modules/peptideStore.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
        this.nameQuery = '';
        this.carousel = null;
    }

    get pageRoot() {
        return document.getElementById('main-page');
    }

    get cardsRoot() {
        return document.getElementById('peptide-cards');
    }

    getHTML() {
        return (
            `
            <div id="main-page">
                <section class="hero">
                    <h1>PeptLab,<br>Research Use Peptides</h1>
                    <p>Каталог исследовательских пептидов. Данные учебные, только для научных целей.</p>
                </section>
                <div class="peptide-carousel-wrap" id="peptide-carousel-root"></div>
                <div class="toolbar" id="peptide-toolbar"></div>
                <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4 peptide-grid" id="peptide-cards"></div>
            </div>
            `
        );
    }

    renderCarousel() {
        this.carousel.render(peptideStore.getAll(), this.clickCard.bind(this));
    }

    renderCards() {
        this.cardsRoot.innerHTML = '';
        const peptides = peptideStore.getAll(this.nameQuery);

        if (peptides.length === 0) {
            this.cardsRoot.insertAdjacentHTML('beforeend', '<p class="empty col-12">Ничего не найдено</p>');
            return;
        }

        peptides.forEach((peptide) => {
            const peptideCard = new PeptideCardComponent(this.cardsRoot);
            peptideCard.render(
                peptide,
                this.clickCard.bind(this),
                this.clickRemove.bind(this)
            );
        });
    }

    clickCard(event) {
        this.carousel.destroy();
        const peptideId = event.target.dataset.id;

        const peptidePage = new PeptidePage(this.parent, peptideId);
        peptidePage.render();
    }

    clickRemove(event) {
        peptideStore.remove(event.target.dataset.id);
        this.renderCarousel();
        this.renderCards();
    }

    clickAdd() {
        peptideStore.addCopyOfFirst();
        this.renderCarousel();
        this.renderCards();
    }

    changeFilter(value) {
        this.nameQuery = value;
        this.renderCards();
    }

    render() {
        this.carousel?.destroy();
        this.parent.innerHTML = '';

        const header = new HeaderComponent(this.parent);
        header.render(() => {
            this.nameQuery = '';
            this.render();
        });

        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        const toolbar = document.getElementById('peptide-toolbar');
        const filterBar = new FilterBarComponent(toolbar);
        filterBar.render(this.changeFilter.bind(this));

        toolbar.insertAdjacentHTML(
            'beforeend',
            '<button id="peptide-add" class="btn btn-primary" type="button">+ Добавить</button>'
        );
        document.getElementById('peptide-add').addEventListener('click', this.clickAdd.bind(this));

        this.carousel = new CarouselComponent(document.getElementById('peptide-carousel-root'));
        this.renderCarousel();
        this.renderCards();
    }
}
