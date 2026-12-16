import {HeaderComponent} from "../../components/header/index.js";
import {PeptideDetailsComponent} from "../../components/peptide-details/index.js";
import {MainPage} from "../main/index.js";
import {PeptideViewerComponent} from "../../components/peptide-viewer/index.js";
import {peptideStore} from "../../modules/peptideStore.js";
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

    // Сравнение последовательностей двух пептидов через isEqual (ДЗ, задание 2.12)
    compareWith(peptide, otherId) {
        const other = peptideStore.getById(otherId);
        const resultElement = document.getElementById('compare-result');
        const same = isEqual(peptide.aminoAcids, other.aminoAcids);
        resultElement.textContent = same
            ? `Последовательности ${peptide.peptideName} и ${other.peptideName} совпадают`
            : `Последовательности ${peptide.peptideName} и ${other.peptideName} различаются`;
    }

    render() {
        this.parent.innerHTML = '';

        const header = new HeaderComponent(this.parent);
        header.render(this.clickHome.bind(this));

        this.parent.insertAdjacentHTML('beforeend', this.getHTML());

        const peptide = peptideStore.getById(this.id);
        if (!peptide) {
            this.pageRoot.insertAdjacentHTML('beforeend', '<p class="empty col-12">Пептид не найден</p>');
            return;
        }

        const others = peptideStore.getAll().filter((item) => item.id !== peptide.id);
        const details = new PeptideDetailsComponent(this.pageRoot);
        details.render(peptide, others, (otherId) => this.compareWith(peptide, otherId));

        // 3D-модель флакона (.glb, three.js)
        const mediaRoot = this.pageRoot.querySelector('.peptide-details__media');
        const viewer = new PeptideViewerComponent(mediaRoot);
        viewer.render();
    }
}
