import {HeaderComponent} from "../../components/header/index.js";
import {FilterBarComponent} from "../../components/filter-bar/index.js";
import {PeptideCardComponent} from "../../components/peptide-card/index.js";
import {PeptidePage} from "../peptide/index.js";
import {peptideStore} from "../../modules/peptideStore.js";
import {getAverage, sumOfSquares, getSumAndMultOfArray} from "../../modules/hw1.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
        this.nameQuery = '';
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
                <div class="toolbar" id="peptide-toolbar"></div>
                <p class="stats" id="peptide-stats"></p>
                <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4 peptide-grid" id="peptide-cards"></div>
            </div>
            `
        );
    }

    renderStats(peptides) {
        const stats = document.getElementById('peptide-stats');
        if (!peptides.length) {
            stats.textContent = '';
            return;
        }

        const purities = peptides.map((item) => item.purityPercent);
        const averagePurity = getAverage(purities);

        // 1.4: сумма цен всех флаконов набора и произведение долей чистоты (совокупная чистота набора)
        const {sum: kitPrice} = getSumAndMultOfArray(
            peptides.map((item) => item.pricePerVial)
        );
        const purityFractions = getSumAndMultOfArray(purities.map((value) => value / 100));

        // 1.3: сумма квадратов отклонений чистоты от средней — показывает разброс качества в наборе
        const purityScatter = sumOfSquares(purities.map((value) => value - averagePurity));

        stats.innerHTML =
            `Найдено: ${peptides.length} · средняя чистота: ${averagePurity.toFixed(2)}%<br>` +
            `Набор из всех флаконов: ${kitPrice} ₽ · совокупная чистота: ${(purityFractions.mult * 100).toFixed(2)}% · ` +
            `разброс чистоты (Σ отклонений²): ${purityScatter.toFixed(3)}`;
    }

    renderCards() {
        this.cardsRoot.innerHTML = '';
        const peptides = peptideStore.getAll(this.nameQuery);
        this.renderStats(peptides);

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
        const peptideId = event.target.dataset.id;

        const peptidePage = new PeptidePage(this.parent, peptideId);
        peptidePage.render();
    }

    clickRemove(event) {
        peptideStore.remove(event.target.dataset.id);
        this.renderCards();
    }

    clickAdd() {
        peptideStore.addCopyOfFirst();
        this.renderCards();
    }

    changeFilter(value) {
        this.nameQuery = value;
        this.renderCards();
    }

    render() {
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

        this.renderCards();
    }
}
