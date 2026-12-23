// ЛР2. Логика калькулятора на JavaScript.
window.onload = function () {
    // --- состояние калькулятора ---
    let a = '';                  // первое число (строкой, набирается по цифрам)
    let b = '';                  // второе число
    let expressionResult = '';   // результат последней операции
    let selectedOperation = null; // выбранная бинарная операция

    // Средняя масса аминокислотного остатка и масса воды (Да) для индивидуальной операции Mr
    const AVG_RESIDUE_MASS = 110;
    const WATER_MASS = 18.015;

    const outputElement = document.getElementById('result');
    const digitButtons = document.querySelectorAll('[id ^= "btn_digit_"]');

    // Убираем артефакты вида 0.1+0.2 = 0.30000000000000004
    function normalize(value) {
        return String(parseFloat(Number(value).toFixed(10)));
    }

    // Возвращает true, если работаем со вторым числом
    function isSecondOperand() {
        return selectedOperation !== null && selectedOperation !== '';
    }

    function getCurrent() {
        return isSecondOperand() ? b : a;
    }

    function setCurrent(value) {
        if (isSecondOperand()) {
            b = value;
        } else {
            a = value;
        }
        outputElement.innerHTML = value === '' ? 0 : value;
    }

    // --- ввод цифр и точки ---
    function onDigitButtonClicked(digit) {
        const current = getCurrent();
        if (digit === '.' && current.includes('.')) return; // вторую точку не ставим
        if (digit === '.' && current === '') {
            setCurrent('0.');
            return;
        }
        setCurrent(current + digit);
    }

    digitButtons.forEach(button => {
        button.onclick = function () {
            onDigitButtonClicked(button.innerHTML);
        };
    });

    // --- бинарные операции: запоминаем выбранную ---
    const operations = {
        btn_op_mult: 'x',
        btn_op_plus: '+',
        btn_op_minus: '-',
        btn_op_div: '/'
    };
    Object.keys(operations).forEach(id => {
        document.getElementById(id).onclick = function () {
            if (a === '') return;
            // цепочка 12 + 3 + 4: перед новой операцией досчитываем предыдущую (12 + 3)
            if (selectedOperation && b !== '') {
                if (!calculate()) return;
            }
            selectedOperation = operations[id];
        };
    });

    // --- унарные операции работают с текущим числом ---
    function applyUnary(fn) {
        const current = getCurrent();
        if (current === '') return;
        const value = fn(Number(current));
        if (!Number.isFinite(value)) {
            outputElement.innerHTML = 'Ошибка';
            return;
        }
        setCurrent(normalize(value));
    }

    document.getElementById('btn_op_sign').onclick = () => applyUnary(x => x * -1);
    document.getElementById('btn_op_percent').onclick = () => applyUnary(x => x / 100);
    document.getElementById('btn_op_sqrt').onclick = () => applyUnary(x => Math.sqrt(x));
    document.getElementById('btn_op_square').onclick = () => applyUnary(x => x * x);

    // Индивидуальная операция: масса пептида из n остатков, Да = 110·n + 18,015.
    // Работает как унарная: берёт введённое n и подставляет результат на экран.
    document.getElementById('btn_op_peptide_mass').onclick = () =>
        applyUnary(n => AVG_RESIDUE_MASS * Math.trunc(n) + WATER_MASS);

    // Backspace: стираем последний символ текущего числа
    document.getElementById('btn_op_back').onclick = function () {
        const current = getCurrent();
        if (current === '') return;
        setCurrent(current.slice(0, -1));
    };

    // --- очистка ---
    document.getElementById('btn_op_clear').onclick = function () {
        a = '';
        b = '';
        selectedOperation = null;
        expressionResult = '';
        outputElement.innerHTML = 0;
    };

    // --- вычисление a <операция> b ---
    // Возвращает false, если результат не число (например, деление на ноль)
    function calculate() {
        switch (selectedOperation) {
            case 'x':
                expressionResult = (+a) * (+b);
                break;
            case '+':
                expressionResult = (+a) + (+b);
                break;
            case '-':
                expressionResult = (+a) - (+b);
                break;
            case '/':
                expressionResult = (+a) / (+b);
                break;
            default:
                break;
        }

        if (!Number.isFinite(expressionResult)) {
            a = '';
            b = '';
            selectedOperation = null;
            outputElement.innerHTML = 'Ошибка';
            return false;
        }

        // результат становится первым числом, второе обнуляем
        a = normalize(expressionResult);
        b = '';
        selectedOperation = null;
        outputElement.innerHTML = a;
        return true;
    }

    // --- равно ---
    document.getElementById('btn_op_equal').onclick = function () {
        if (a === '' || b === '' || !selectedOperation) return;
        calculate();
    };
};
