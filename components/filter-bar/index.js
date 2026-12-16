// Фильтр карточек по названию пептида
export class FilterBarComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML() {
        return (
            `
            <input id="peptide-filter" class="filter-input" type="search"
                   placeholder="Найти пептид по названию…" autocomplete="off">
            `
        );
    }

    addListeners(listener) {
        document
            .getElementById('peptide-filter')
            .addEventListener('input', (event) => listener(event.target.value));
    }

    render(listener) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML());
        this.addListeners(listener);
    }
}
