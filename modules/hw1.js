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

// ---------- Задачи 3 уровня (для группы ИУ5: 3.1–3.6) ----------

// 3.1 merge: объединяет любое количество объектов; при совпадении поля остаётся значение, которое встретилось раньше
export function merge(...objects) {
    const result = {};
    objects.forEach((object) => {
        Object.keys(object).forEach((key) => {
            if (!Object.prototype.hasOwnProperty.call(result, key)) {
                result[key] = object[key];
            }
        });
    });
    return result;
}

// 3.2 inverse: разворачивает массив. Положительное число — первые n элементов остаются на месте,
// отрицательное — на месте остаются |n| элементов в конце.
export function inverse(arr, count = 0) {
    const keep = Math.min(Math.abs(count), arr.length);
    if (count >= 0) {
        return [...arr.slice(0, keep), ...arr.slice(keep).reverse()];
    }
    return [...arr.slice(0, arr.length - keep).reverse(), ...arr.slice(arr.length - keep)];
}

// 3.3 flatten: массив массивов любой вложенности -> плоский массив
export function flatten(arr) {
    const result = [];
    arr.forEach((item) => {
        if (Array.isArray(item)) {
            result.push(...flatten(item));
        } else {
            result.push(item);
        }
    });
    return result;
}

// 3.4 sort: буквы в словах по алфавиту, затем слова в предложении; первая буква прописная, остальные строчные
export function sort(sentence) {
    return sentence
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => {
            const letters = word.toLowerCase().split('').sort().join('');
            return letters.charAt(0).toUpperCase() + letters.slice(1);
        })
        .sort()
        .join(' ');
}

// 3.5 anagram: группы слов-анаграмм (только группы из 2+ слов), слова и группы отсортированы
export function anagram(words) {
    const groups = new Map();
    words.forEach((word) => {
        const key = word.toLowerCase().split('').sort().join('');
        if (!groups.has(key)) {
            groups.set(key, []);
        }
        groups.get(key).push(word);
    });
    return [...groups.values()]
        .filter((group) => group.length > 1)
        .map((group) => [...group].sort())
        .sort((first, second) => first[0].localeCompare(second[0]));
}

// 3.6 rle: RLE-сжатие строки, «AAABCC» -> «A3BC2» (единичная серия записывается без числа)
export function rle(text) {
    let result = '';
    let index = 0;
    while (index < text.length) {
        let end = index;
        while (end < text.length && text[end] === text[index]) {
            end++;
        }
        const length = end - index;
        result += text[index] + (length > 1 ? length : '');
        index = end;
    }
    return result;
}
