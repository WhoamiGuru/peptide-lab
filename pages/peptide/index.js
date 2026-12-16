import {HeaderComponent} from "../../components/header/index.js";
import {PeptideDetailsComponent} from "../../components/peptide-details/index.js";
import {MainPage} from "../main/index.js";
import {peptideStore} from "../../modules/peptideStore.js";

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

        const details = new PeptideDetailsComponent(this.pageRoot);
        details.render(peptide);
    }
}
