

const display = document.getElementById("display");
const numberButtons = document.querySelectorAll(".btn");
const operatorButtons = document.querySelectorAll(".btn-operator");
const clearButton = document.querySelector(".btn-clear");
const equalsButton = document.querySelector(".btn-equals");

let expression = "";

/* Numbers & dot */
numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (display.textContent === "0") {
      expression = button.textContent;
    } else {
      expression += button.textContent;
    }
    display.textContent = expression;
  });
});

/* Operators */
operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const lastChar = expression.slice(-1);
    const operators = ["+", "-", "*", "÷"];

    if (operators.includes(lastChar)) return;

    expression += button.textContent;
    display.textContent = expression; 
  });
});

/* Clear */
clearButton.addEventListener("click", () => {
  expression = "";
  display.textContent = "0";
});

/* Equals */
equalsButton.addEventListener("click", () => {
  try {
    const result = eval(
      expression
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
    );

    display.textContent = result;
    expression = result.toString();
  } catch {
    display.textContent = "Error";
    expression = "";
  }
});
