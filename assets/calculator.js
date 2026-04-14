const calculator = {
  displayNumber: '0',
  operator: null,
  firstNumber: null,
  waitingForSecondNumber: false
};

function updateDisplay() {
  document.querySelector("#displayNumber").innerText = calculator.displayNumber;
}

function clearCalculator() {
  calculator.displayNumber = '0';
  calculator.operator = null;
  calculator.firstNumber = null;
  calculator.waitingForSecondNumber = false;
}

function inputDigit(digit) {
  // If waiting for second number, start fresh
  if (calculator.waitingForSecondNumber) {
    calculator.displayNumber = digit;
    calculator.waitingForSecondNumber = false;
    return;
  }

  if (calculator.displayNumber === '0') {
    calculator.displayNumber = digit;
  } else {
    calculator.displayNumber += digit;
  }
}

function inputDecimal() {
  // If waiting for second number, start with '0.'
  if (calculator.waitingForSecondNumber) {
    calculator.displayNumber = '0.';
    calculator.waitingForSecondNumber = false;
    return;
  }
  // Only add decimal if there isn't one already
  if (!calculator.displayNumber.includes('.')) {
    calculator.displayNumber += '.';
  }
}

function inverseNumber() {
  if (calculator.displayNumber === '0') {
    return;
  }
  // Convert to number, negate, then back to string
  const num = parseFloat(calculator.displayNumber) * -1;
  calculator.displayNumber = String(num);
}

function handleOperator(operator) {
  // If there's already a pending calculation, compute it first
  if (calculator.waitingForSecondNumber) {
    calculator.operator = operator;
    return;
  }

  // If there's a firstNumber and operator already, compute before setting new operator
  if (calculator.firstNumber !== null && calculator.operator !== null && !calculator.waitingForSecondNumber) {
    performCalculation();
  }

  calculator.operator = operator;
  calculator.waitingForSecondNumber = true;
  calculator.firstNumber = calculator.displayNumber;
}

function performCalculation() {
  if (calculator.firstNumber == null || calculator.operator == null) {
    return;
  }

  const first = parseFloat(calculator.firstNumber);
  const second = parseFloat(calculator.displayNumber);
  let result = 0;

  switch (calculator.operator) {
    case '+':
      result = first + second;
      break;
    case '-':
      result = first - second;
      break;
    case '*':
      result = first * second;
      break;
    case '/':
      if (second === 0) {
        calculator.displayNumber = 'Error';
        calculator.operator = null;
        calculator.firstNumber = null;
        calculator.waitingForSecondNumber = false;
        return;
      }
      result = first / second;
      break;
    default:
      return;
  }

  // Avoid floating point display issues (e.g. 0.1 + 0.2 = 0.30000000004)
  calculator.displayNumber = String(parseFloat(result.toFixed(10)));
  calculator.operator = null;
  calculator.firstNumber = null;
  calculator.waitingForSecondNumber = false;
}

const buttons = document.querySelectorAll(".button");
for (let button of buttons) {
  button.addEventListener('click', function(event) {

    const target = event.target;

    if (target.classList.contains('clear')) {
      clearCalculator();
      updateDisplay();
      return;
    }

    if (target.classList.contains('negatif')) {
      inverseNumber();
      updateDisplay();
      return;
    }

    if (target.classList.contains('decimal')) {
      inputDecimal();
      updateDisplay();
      return;
    }

    if (target.classList.contains('equals')) {
      performCalculation();
      updateDisplay();
      return;
    }

    if (target.classList.contains('operator')) {
      handleOperator(target.innerText);
      updateDisplay();
      return;
    }

    inputDigit(target.innerText);
    updateDisplay();
  });
}
