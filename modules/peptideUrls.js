// Все адреса API в одном месте: при смене сервера достаточно поправить baseUrl
class PeptideUrls {
    constructor() {
        this.baseUrl = 'http://localhost:3000';
    }

    getPeptides(peptideName = '') {
        const query = peptideName ? `?peptideName=${encodeURIComponent(peptideName)}` : '';
        return `${this.baseUrl}/peptides${query}`;
    }

    getPeptideById(id) {
        return `${this.baseUrl}/peptides/${id}`;
    }

    createPeptide() {
        return `${this.baseUrl}/peptides`;
    }

    removePeptideById(id) {
        return `${this.baseUrl}/peptides/${id}`;
    }

    updatePeptideById(id) {
        return `${this.baseUrl}/peptides/${id}`;
    }
}

export const peptideUrls = new PeptideUrls();
