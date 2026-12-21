// მოქმედებები
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

// ამოწმებს პასუხს
const isValidNumber = (text) => text.trim() !== '' && Number(text) >= -1000 && Number(text) <= 1000;

// კითხულობს რიცხვს
function readNumber(message) {
    let answer = prompt(message);

    while (answer !== null && !isValidNumber(answer)) { // არასწორზე თავიდან ვკითხულობთ
        answer = prompt('ჩაწერე რიცხვი -1000-დან 1000-მდე:');
    }

    if (answer === null) {
        return null;
    }

    return Number(answer);
}

// ირჩევს მოქმედებას
function calculate(a, operator, b) {
    if (operator === '+') {
        return add(a, b);
    } else if (operator === '-') {
        return subtract(a, b);
    } else if (operator === '*') {
        return multiply(a, b);
    } else if (operator === '/') {
        return divide(a, b);
    }

    return null;
}

// ქმნის შედეგს
function formatResult(a, operator, b) {
    if (operator === '/' && b === 0) {
        return 'ნულზე გაყოფა არ შეიძლება';
    }

    const result = calculate(a, operator, b);

    if (result === null) {
        return `უცნობი მოქმედება: ${operator}`;
    }

    return `${a} ${operator} ${b} = ${result}`;
}


let message = 'კალკულატორი დაიხურა'; // Cancel-ის ტექსტი

const firstNumber = readNumber('პირველი რიცხვი:'); // პირველი რიცხვი

if (firstNumber !== null) {
    let operator = prompt('მოქმედება (+, -, *, /):'); // მოქმედება

    if (operator !== null) {
        operator = operator.trim();

        const secondNumber = readNumber('მეორე რიცხვი:'); // მეორე რიცხვი

        if (secondNumber !== null) {
            message = formatResult(firstNumber, operator, secondNumber);
        }
    }
}

console.log(message); // შედეგი
alert(message);