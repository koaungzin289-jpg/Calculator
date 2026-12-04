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

let firstNumber;
let operator;
let shouldResetDisplay = false;
numbers.forEach((number) =>
  number.addEventListener("click", () => {
    let clickNumber = number.textContent;
    if (display.textContent === "0") {
      display.textContent = "";
    }
    if (shouldResetDisplay) {
      display.textContent = "";
      shouldResetDisplay = false;
    }
    display.textContent += clickNumber;
  }),
);

operators.forEach((opera) =>
  opera.addEventListener("click", () => {
    operator = opera.dataset.operator;
    firstNumber = Number(display.textContent);
    shouldResetDisplay = true;
  }),
);

equal.addEventListener("click", () => {
  if (firstNumber === undefined || shouldResetDisplay) {
    return;
  }
  let secondNumber = Number(display.textContent);
  let result = operate(operator, firstNumber, secondNumber);
  display.textContent = result;
  firstNumber = undefined;
  operator = undefined;
  shouldResetDisplay = true;
});
