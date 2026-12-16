// Домашнее задание, часть 1: задачи на циклы, массивы, коллекции и объекты.

// ---------- Задание 2.12 (2 уровень) ----------
// isEqual сравнивает любые два значения и возвращает true, если они идентичны.
// Типы: undefined, null, boolean, number, string, object (+ массивы, которые считаем отдельным видом).
export function isEqual(first, second) {
    // примитивы и ссылки на один и тот же объект; NaN считаем равным NaN
    if (first === second) {
        return true;
    }
    if (typeof first === 'number' && typeof second === 'number') {
        return Number.isNaN(first) && Number.isNaN(second);
    }

    // разные «виды» значений (в т.ч. массив и объект) не равны
    const firstIsArray = Array.isArray(first);
    const secondIsArray = Array.isArray(second);
    if (firstIsArray !== secondIsArray) {
        return false;
    }

    // дальше сравниваем только настоящие объекты (null и примитивы отсеяны)
    const firstIsObject = typeof first === 'object' && first !== null;
    const secondIsObject = typeof second === 'object' && second !== null;
    if (!firstIsObject || !secondIsObject) {
        return false;
    }

    if (firstIsArray) {
        if (first.length !== second.length) {
            return false;
        }
        return first.every((item, index) => isEqual(item, second[index]));
    }

    const firstKeys = Object.keys(first);
    const secondKeys = Object.keys(second);
    if (firstKeys.length !== secondKeys.length) {
        return false;
    }
    // порядок ключей не важен, но набор и значения должны совпасть
    return firstKeys.every(
        (key) => Object.prototype.hasOwnProperty.call(second, key) && isEqual(first[key], second[key])
    );
}

// ---------- Задачи 1 уровня ----------

// 1.1 Склеивает массив строк по разделителю
export function concatenate(items, separator) {
    let result = '';
    for (let index = 0; index < items.length; index++) {
        result += index === 0 ? items[index] : separator + items[index];
    }
    return result;
}

// 1.2 Количество повторяющихся элементов (значений, которые встречаются больше одного раза)
export function countIdentic(arr) {
    const counter = new Map();
    arr.forEach((item) => counter.set(item, (counter.get(item) || 0) + 1));
    let duplicates = 0;
    counter.forEach((count) => {
        if (count > 1) {
            duplicates++;
        }
    });
    return duplicates;
}

// 1.3 Сумма квадратов
export function sumOfSquares(arr) {
    return arr.reduce((sum, value) => sum + value * value, 0);
}

// 1.4 Сумма и произведение значений массива
export function getSumAndMultOfArray(arr) {
    let sum = 0;
    let mult = 1;
    arr.forEach((value) => {
        sum += value;
        mult *= value;
    });
    return {sum, mult};
}

// 1.5 Перемещение элемента из позиции from в позицию to (возвращает новый массив)
export function moveElement(arr, from, to) {
    const result = [...arr];
    if (from < 0 || from >= result.length || to < 0 || to >= result.length) {
        return result;
    }
    const [moved] = result.splice(from, 1);
    result.splice(to, 0, moved);
    return result;
}

// 1.6 Сравнение двух массивов
export function isEqualArrays(first, second) {
    return first.length === second.length && first.every((value, index) => value === second[index]);
}

// 1.7 Сравнение двух (плоских) объектов
export function isEqualObj(first, second) {
    const firstKeys = Object.keys(first);
    return firstKeys.length === Object.keys(second).length
        && firstKeys.every((key) => key in second && first[key] === second[key]);
}

// 1.8 Среднее арифметическое
export function getAverage(arr) {
    if (arr.length === 0) {
        return 0;
    }
    return arr.reduce((sum, value) => sum + value, 0) / arr.length;
}

// 1.9 Заполнение нового массива значением
export function fill(arraySize, data) {
    return Array.from({length: arraySize}, () => data);
}

// 1.10 Очистка массива от false, undefined, '', 0, null (и NaN)
export function erase(arr) {
    return arr.filter(Boolean);
}

// ---------- Задание в приложении: цикл по событию, а не по счётчику ----------
// Генерирует номер партии вида PEP-2612-0042 и повторяет попытку, пока номер не станет уникальным.
export function generateBatchCode(existingCodes, random = Math.random) {
    const used = new Set(existingCodes); // коллекция: множество
    let code;
    do {
        const tail = String(Math.floor(random() * 10000)).padStart(4, '0');
        code = 'PEP-2612-' + tail;
    } while (used.has(code));
    return code;
}
