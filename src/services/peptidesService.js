const fileService = require('./fileService');

// Путь к файлу данных устанавливается при инициализации
let dataFilePath;

const init = (filePath) => {
    dataFilePath = filePath;
};

// Список пептидов; необязательный фильтр по названию (peptideName)
const findAll = (peptideName) => {
    const peptides = fileService.readData(dataFilePath);
    if (peptideName) {
        return peptides.filter((peptide) =>
            peptide.peptideName.toLowerCase().includes(peptideName.toLowerCase())
        );
    }
    return peptides;
};

// Поиск по peptideName (точное совпадение, регистр не важен).
// Число, не найденное среди названий, считается id: так открывает карточку фронтенд из public.
const findOne = (peptideName) => {
    const peptides = fileService.readData(dataFilePath);
    const name = peptideName.toLowerCase();
    return peptides.find((peptide) => peptide.peptideName.toLowerCase() === name)
        || peptides.find((peptide) => String(peptide.id) === peptideName);
};

const create = (peptideData) => {
    const peptides = fileService.readData(dataFilePath);

    // новый id = максимальный + 1
    const newId = peptides.length > 0
        ? Math.max(...peptides.map((peptide) => peptide.id)) + 1
        : 1;

    const newPeptide = {id: newId, ...peptideData};
    peptides.push(newPeptide);
    fileService.writeData(dataFilePath, peptides);

    return newPeptide;
};

const update = (id, peptideData) => {
    const peptides = fileService.readData(dataFilePath);
    const index = peptides.findIndex((peptide) => peptide.id === id);

    if (index === -1) {
        return null;
    }

    // id менять нельзя
    peptides[index] = {...peptides[index], ...peptideData, id};
    fileService.writeData(dataFilePath, peptides);

    return peptides[index];
};

const remove = (id) => {
    const peptides = fileService.readData(dataFilePath);
    const rest = peptides.filter((peptide) => peptide.id !== id);

    if (rest.length === peptides.length) {
        return false; // ничего не удалили
    }

    fileService.writeData(dataFilePath, rest);
    return true;
};

module.exports = {init, findAll, findOne, create, update, remove};
