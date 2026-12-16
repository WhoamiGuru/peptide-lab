import {peptideList} from "../data/peptides.js";
import {generateBatchCode} from "./hw1.js";

// Хранилище на mock-данных: пока нет бэкенда, список живёт в памяти страницы.
class PeptideStore {
    constructor() {
        this.items = peptideList.map((item) => ({...item}));
    }

    getAll(nameQuery = '') {
        const query = nameQuery.trim().toLowerCase();
        if (!query) {
            return this.items;
        }
        return this.items.filter((item) => item.peptideName.toLowerCase().includes(query));
    }

    getById(id) {
        return this.items.find((item) => item.id === Number(id));
    }

    // Кнопка «Добавить»: копирует первую карточку списка
    addCopyOfFirst() {
        const first = this.items[0];
        if (!first) {
            return null;
        }
        const nextId = Math.max(...this.items.map((item) => item.id)) + 1;
        const batchCode = generateBatchCode(this.items.map((item) => item.batchCode));
        const copy = {...first, aminoAcids: [...first.aminoAcids], id: nextId, batchCode};
        this.items.push(copy);
        return copy;
    }

    remove(id) {
        const before = this.items.length;
        this.items = this.items.filter((item) => item.id !== Number(id));
        return this.items.length !== before;
    }
}

export const peptideStore = new PeptideStore();
