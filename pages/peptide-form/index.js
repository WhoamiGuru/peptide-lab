import {HeaderComponent} from "../../components/header/index.js";
import {PeptideFormComponent} from "../../components/peptide-form/index.js";
import {MainPage} from "../main/index.js";
import {api} from "../../modules/api.js";
import {generateBatchCode, merge} from "../../modules/hw1.js";

// Значения по умолчанию для нового пептида
const defaultPeptide = {src: 'assets/vials/ghk-cu.svg', purityPercent: 98, vialMg: 10, pricePerVial: 1000};

// Страница добавления (id === null) и редактирования пептида
export class PeptideFormPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    get pageRoot() {
        return document.getElementById('peptide-form-page');
    }

    getHTML() {
        return (
            `
            <div id="peptide-form-page" class="detail-page"></div>
            `
        );
    }

    clickHome() {
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }

    async getData() {
        try {
            if (this.id !== null) {
                // редактирование: подставляем данные пептида в поля
                this.renderForm(await api.getPeptideById(this.id));
                return;
            }

            // добавление: предлагаем уникальный номер партии (по списку с сервера)
            const list = await api.getPeptides();
            const codes = list.map((item) => item.batchCode);
            // merge (задание 3.1): при совпадении полей остаётся значение из первого объекта
            this.renderForm(merge({batchCode: generateBatchCode(codes)}, defaultPeptide));
        } catch (error) {
            this.pageRoot.insertAdjacentHTML('beforeend', '<p class="empty col-12">Не удалось загрузить данные</p>');
        }
    }

    renderForm(peptide) {
        this.form = new PeptideFormComponent(this.pageRoot);
        this.form.render(peptide, this.clickSave.bind(this));
    }

    // Сохранение: POST для нового пептида, PATCH для существующего
    async clickSave(data) {
        if (!data.peptideName || data.aminoAcids.length === 0 || !data.batchCode) {
            this.form.showMessage('Заполните название, последовательность и номер партии');
            return;
        }
        if ([data.purityPercent, data.vialMg, data.pricePerVial].some((value) => Number.isNaN(value))) {
            this.form.showMessage('Чистота, масса и цена должны быть числами');
            return;
        }

        try {
            if (this.id === null) {
                await api.createPeptide(data);
            } else {
                await api.updatePeptide(this.id, data);
            }
            this.clickHome();
        } catch (error) {
            this.form.showMessage(`Не удалось сохранить: ${error.message}`);
        }
    }

    render() {
        this.parent.innerHTML = '';

        const header = new HeaderComponent(this.parent);
        header.render(this.clickHome.bind(this));

        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.getData();
    }
}
