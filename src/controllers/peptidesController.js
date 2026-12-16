const peptidesService = require('../services/peptidesService');

// Поля, которые обязательно должны быть у нового пептида
const REQUIRED_FIELDS = ['src', 'peptideName', 'aminoAcids', 'purityPercent', 'vialMg', 'pricePerVial', 'batchCode', 'shortInfo'];

const isValidPeptide = (body) =>
    REQUIRED_FIELDS.every((field) => body[field] !== undefined && body[field] !== '')
    && Array.isArray(body.aminoAcids);

// Приводим числовые поля к числам, чтобы в JSON они не превращались в строки
const normalizeNumbers = (body) => {
    const result = {...body};
    ['purityPercent', 'vialMg', 'pricePerVial'].forEach((field) => {
        if (result[field] !== undefined) {
            result[field] = Number(result[field]);
        }
    });
    return result;
};

// GET /peptides?peptideName=...
const getAllPeptides = (req, res) => {
    const {peptideName} = req.query;
    const peptides = peptidesService.findAll(peptideName);
    res.json(peptides);
};

// GET /peptides/:peptideName — поиск одного пептида по названию
const getPeptideByName = (req, res) => {
    const peptide = peptidesService.findOne(req.params.peptideName);

    if (!peptide) {
        return res.status(404).json({error: 'Пептид не найден'});
    }

    res.json(peptide);
};

// POST /peptides
const createPeptide = (req, res) => {
    if (!isValidPeptide(req.body)) {
        return res.status(400).json({error: 'Не все поля заполнены'});
    }

    const newPeptide = peptidesService.create(normalizeNumbers(req.body));
    res.status(201).json(newPeptide);
};

// PATCH /peptides/:id
const updatePeptide = (req, res) => {
    const id = parseInt(req.params.id);
    const updatedPeptide = peptidesService.update(id, normalizeNumbers(req.body));

    if (!updatedPeptide) {
        return res.status(404).json({error: 'Пептид не найден'});
    }

    res.json(updatedPeptide);
};

// DELETE /peptides/:id
const deletePeptide = (req, res) => {
    const id = parseInt(req.params.id);
    const success = peptidesService.remove(id);

    if (!success) {
        return res.status(404).json({error: 'Пептид не найден'});
    }

    res.status(204).send(); // 204 No Content
};

module.exports = {
    getAllPeptides,
    getPeptideByName,
    createPeptide,
    updatePeptide,
    deletePeptide
};
