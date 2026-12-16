// Шапка сайта с кнопкой «Домой» (есть на обеих страницах)
export class HeaderComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML() {
        return (
            `
            <header class="site-header navbar bg-white border-bottom sticky-top px-3 px-md-5">
                <div class="site-header__logo">
                    <span class="site-header__icon">⚗</span>
                    <span>Pept<span class="site-header__accent">Lab</span></span>
                </div>
                <button id="home-button" class="btn btn-outline-primary" type="button">⌂ Домой</button>
            </header>
            `
        );
    }

    addListeners(listener) {
        document
            .getElementById('home-button')
            .addEventListener('click', listener);
    }

    render(listener) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.addListeners(listener);
    }
}
