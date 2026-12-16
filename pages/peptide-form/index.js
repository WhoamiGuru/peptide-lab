import {HeaderComponent} from "../../components/header/index.js";
import {PeptideFormComponent} from "../../components/peptide-form/index.js";
import {MainPage} from "../main/index.js";
import {ajax} from "../../modules/ajax.js";
import {peptideUrls} from "../../modules/peptideUrls.js";
import {generateBatchCode} from "../../modules/hw1.js";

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

    getData() {
        if (this.id !== null) {
            // редактирование: подставляем данные пептида в поля
            ajax.get(peptideUrls.getPeptideById(this.id), (peptide, status) => {
                if (status !== 200) {
                    this.pageRoot.insertAdjacentHTML('beforeend', '<p class="empty">Пептид не найден</p>');
                    return;
                }
                this.renderForm(peptide);
            });
            return;
        }

        // добавление: предлагаем уникальный номер партии (по списку с сервера)
        ajax.get(peptideUrls.getPeptides(), (list) => {
            const codes = Array.isArray(list) ? list.map((item) => item.batchCode) : [];
            this.renderForm({batchCode: generateBatchCode(codes), src: 'assets/vials/ghk-cu.svg'});
        });
    }

    renderForm(peptide) {
        const form = new PeptideFormComponent(this.pageRoot);
        form.render(peptide);
    }

    render() {
        this.parent.innerHTML = '';

        const header = new HeaderComponent(this.parent);
        header.render(this.clickHome.bind(this));

        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.getData();
    }
}
