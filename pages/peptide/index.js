import {HeaderComponent} from "../../components/header/index.js";
import {PeptideDetailsComponent} from "../../components/peptide-details/index.js";
import {PeptideViewerComponent} from "../../components/peptide-viewer/index.js";
import {MainPage} from "../main/index.js";
import {PeptideFormPage} from "../peptide-form/index.js";
import {ajax} from "../../modules/ajax.js";
import {peptideUrls} from "../../modules/peptideUrls.js";
import {isEqual} from "../../modules/hw1.js";

export class PeptidePage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    get pageRoot() {
        return document.getElementById('peptide-page');
    }

    getHTML() {
        return (
            `
            <div id="peptide-page" class="detail-page"></div>
            `
        );
    }

    clickHome() {
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }

    // GET /peptides/:id, затем GET /peptides (для списка сравнения)
    getData() {
        ajax.get(peptideUrls.getPeptideById(this.id), (peptide, status) => {
            if (status !== 200) {
                this.pageRoot.insertAdjacentHTML('beforeend', '<p class="empty col-12">Пептид не найден</p>');
                return;
            }
            ajax.get(peptideUrls.getPeptides(), (list) => {
                this.renderData(peptide, Array.isArray(list) ? list : []);
            });
        });
    }

    renderData(peptide, list) {
        const others = list.filter((item) => item.id !== peptide.id);
        const details = new PeptideDetailsComponent(this.pageRoot);
        details.render(
            peptide,
            others,
            (otherId) => this.compareWith(peptide, others.find((item) => item.id === Number(otherId))),
            () => this.clickEdit()
        );

        // 3D-модель флакона (.glb, three.js)
        const mediaRoot = this.pageRoot.querySelector('.peptide-details__media');
        const viewer = new PeptideViewerComponent(mediaRoot);
        viewer.render();
    }

    clickEdit() {
        const formPage = new PeptideFormPage(this.parent, this.id);
        formPage.render();
    }

    // Сравнение последовательностей двух пептидов через isEqual (ДЗ, задание 2.12)
    compareWith(peptide, other) {
        const same = isEqual(peptide.aminoAcids, other.aminoAcids);
        document.getElementById('compare-result').textContent = same
            ? `Последовательности ${peptide.peptideName} и ${other.peptideName} совпадают`
            : `Последовательности ${peptide.peptideName} и ${other.peptideName} различаются`;
    }

    render() {
        this.parent.innerHTML = '';

        const header = new HeaderComponent(this.parent);
        header.render(this.clickHome.bind(this));

        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.getData();
    }
}
