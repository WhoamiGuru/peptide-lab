import {HeaderComponent} from "../../components/header/index.js";
import {FilterBarComponent} from "../../components/filter-bar/index.js";
import {PeptideCardComponent} from "../../components/peptide-card/index.js";
import {PeptidePage} from "../peptide/index.js";
import {PeptideFormPage} from "../peptide-form/index.js";
import {ajax} from "../../modules/ajax.js";
import {peptideUrls} from "../../modules/peptideUrls.js";
import {getAverage} from "../../modules/hw1.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
        this.nameQuery = '';
        this.filterTimer = null;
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
                    <p>Каталог исследовательских пептидов. Данные приходят с сервера по API.</p>
                </section>
                <div class="toolbar" id="peptide-toolbar"></div>
                <p class="stats" id="peptide-stats"></p>
                <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4 peptide-grid" id="peptide-cards"></div>
            </div>
            `
        );
    }

    // Получаем список с сервера (GET /peptides?peptideName=...)
    getData() {
        ajax.get(peptideUrls.getPeptides(this.nameQuery), (data, status) => {
            if (status !== 200 || !Array.isArray(data)) {
                this.renderError(status);
                return;
            }
            this.renderData(data);
        });
    }

    renderError(status) {
        document.getElementById('peptide-stats').textContent = '';
        this.cardsRoot.innerHTML =
            `<p class="empty col-12">Не удалось получить данные (код ${status}). Запущен ли сервер ЛР4 на порту 3000?</p>`;
    }

    renderData(peptides) {
        this.cardsRoot.innerHTML = '';

        const averagePurity = getAverage(peptides.map((item) => item.purityPercent));
        document.getElementById('peptide-stats').textContent = peptides.length
            ? `Найдено: ${peptides.length} · средняя чистота: ${averagePurity.toFixed(2)}%`
            : '';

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
        const peptidePage = new PeptidePage(this.parent, event.target.dataset.id);
        peptidePage.render();
    }

    // DELETE /peptides/:id, затем перерисовываем список
    clickRemove(event) {
        ajax.delete(peptideUrls.removePeptideById(event.target.dataset.id), () => {
            this.getData();
        });
    }

    clickAdd() {
        const formPage = new PeptideFormPage(this.parent, null);
        formPage.render();
    }

    // Фильтр: отправляем запрос с query-параметром, с небольшой задержкой при наборе
    changeFilter(value) {
        this.nameQuery = value;
        clearTimeout(this.filterTimer);
        this.filterTimer = setTimeout(() => this.getData(), 250);
    }

    render() {
        this.parent.innerHTML = '';

        const header = new HeaderComponent(this.parent);
        header.render(() => {
            const mainPage = new MainPage(this.parent);
            mainPage.render();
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

        this.getData();
    }
}
