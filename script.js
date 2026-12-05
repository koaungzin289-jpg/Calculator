function add(x, y) {
  return x + y;
}
function subtract(x, y) {
  return x - y;
}
function multiply(x, y) {
  return x * y;
}
function divide(x, y) {
  return x / y;
}

function operate(operator, x, y) {
  switch (operator) {
    case "+":
      return add(x, y);
    case "-":
      return subtract(x, y);
    case "*":
      return multiply(x, y);
    case "/":
      return divide(x, y);
    default:
      throw new Error("Unknown operator");
  }
}
const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");
const equal = document.querySelector(".equal");
const display = document.querySelector(".display");
const clear = document.querySelector(".clear");
const backspace = document.querySelector(".backspace");

let firstNumber;
let operator;
let secondNumber;
let shouldResetDisplay = false;
numbers.forEach((number) =>
  number.addEventListener("click", () => {
    let clickNumber = number.textContent;
    if (clickNumber === ".") {
      if (shouldResetDisplay) {
        if (secondNumber === undefined) {
          secondNumber = "0";
          display.textContent += secondNumber;
        } else {
          if (secondNumber.includes(".")) {
            return;
          }
        }
      } else {
        if (display.textContent.includes(".")) {
          return;
        }
      }
    } else {
      if (display.textContent === "0") {
        display.textContent = "";
      }
    }

    if (shouldResetDisplay) {
      if (secondNumber === undefined) {
        secondNumber = clickNumber;
      } else {
        secondNumber += clickNumber;
      }
    }
    display.textContent += clickNumber;
  }),
);

operators.forEach((opera) =>
  opera.addEventListener("click", () => {
    if (shouldResetDisplay) {
      firstNumber = secondNumber
        ? operate(operator, firstNumber, Number(secondNumber))
        : Number(display.textContent.slice(0, -1));
    } else {
      firstNumber = secondNumber
        ? operate(operator, firstNumber, Number(secondNumber))
        : Number(display.textContent);
    }
    operator = opera.dataset.operator;
    display.textContent = firstNumber + opera.textContent;
    secondNumber = undefined;
    shouldResetDisplay = true;
  }),
);

equal.addEventListener("click", () => {
  if (
    firstNumber === undefined ||
    secondNumber === undefined ||
    operator === undefined
  ) {
    return;
  }
  let second = Number(secondNumber);
  let result = operate(operator, firstNumber, second);
  display.textContent = Number.isInteger(result) ? result : Number(result.toFixed(5));
  firstNumber = undefined;
  operator = undefined;
  secondNumber = undefined;
  shouldResetDisplay = false;
});

clear.addEventListener("click", () => {
  firstNumber = undefined;
  operator = undefined;
  secondNumber = undefined;
  display.textContent = 0;
  shouldResetDisplay = false;
});

backspace.addEventListener("click", () => {
  if (display.textContent === "0") {
    return;
  }
  if (secondNumber) {
    secondNumber = secondNumber.slice(0, -1);
  }
  let currentDisplay = display.textContent;
  if (
    currentDisplay.slice(-1) === "+" ||
    currentDisplay.slice(-1) === "-" ||
    currentDisplay.slice(-1) === "*" ||
    currentDisplay.slice(-1) === "/"
  ) {
    operator = undefined;
    firstNumber = Number(display.textContent);
    secondNumber = undefined;
    shouldResetDisplay = false;
  }
  let updateDisplay = currentDisplay.slice(0, -1);
  if (updateDisplay.length < 1) {
    updateDisplay = 0;
  }
  display.textContent = updateDisplay;
});
