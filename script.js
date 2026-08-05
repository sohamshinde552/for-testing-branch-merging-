const display = document.getElementById('display');
const keys = document.querySelector('.calculator__keys');

let currentInput = '0';
let previousValue = null;
let operator = null;
let resetNext = false;

function formatOperator(op) {
  switch (op) {
    case '*': return '×';
    case '/': return '÷';
    default: return op;
  }
}

function updateDisplay() {
  if (operator !== null && previousValue !== null) {
    const expression = resetNext
      ? `${previousValue} ${formatOperator(operator)}`
      : `${previousValue} ${formatOperator(operator)} ${currentInput}`;

    display.textContent = expression;
    return;
  }

  display.textContent = currentInput;
}

function calculate(firstValue, secondValue, op) {
  const a = Number(firstValue);
  const b = Number(secondValue);

  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? 'Error' : a / b;
    default: return b;
  }
}

function inputNumber(value) {
  if (resetNext) {
    currentInput = value;
    resetNext = false;
    return;
  }

  currentInput = currentInput === '0' ? value : currentInput + value;
}

function inputDecimal() {
  if (resetNext) {
    currentInput = '0.';
    resetNext = false;
    return;
  }

  if (!currentInput.includes('.')) {
    currentInput += '.';
  }
}

function chooseOperator(nextOperator) {
  if (operator && previousValue !== null && !resetNext) {
    const result = calculate(previousValue, currentInput, operator);
    currentInput = String(result);
    previousValue = result;
  } else {
    previousValue = currentInput;
  }

  operator = nextOperator;
  resetNext = true;
}

function equals() {
  if (operator === null || previousValue === null) {
    return;
  }

  const result = calculate(previousValue, currentInput, operator);
  currentInput = String(result);
  previousValue = null;
  operator = null;
  resetNext = true;
}

function clearAll() {
  currentInput = '0';
  previousValue = null;
  operator = null;
  resetNext = false;
}

function backspace() {
  if (resetNext) {
    currentInput = '0';
    resetNext = false;
    return;
  }

  currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
}

keys.addEventListener('click', (event) => {
  const button = event.target.closest('button');

  if (!button) {
    return;
  }

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === 'number') {
    inputNumber(value);
  } else if (action === 'decimal') {
    inputDecimal();
  } else if (action === 'operator') {
    chooseOperator(value);
  } else if (action === 'equals') {
    equals();
  } else if (action === 'clear') {
    clearAll();
  } else if (action === 'backspace') {
    backspace();
  }

  updateDisplay();
});

updateDisplay();