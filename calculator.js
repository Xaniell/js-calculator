let buttonNumbers = [
  "C",
  "DEL",
  "%",
  "÷",
  "7",
  "8",
  "9",
  "×",
  "4",
  "5",
  "6",
  "-",
  "1",
  "2",
  "3",
  "+",
  "0",
  ".",
  "=",
];

const theDisplay = document.querySelector(".display");
const theButtons = document.querySelector(".buttons");

function calculation() {
  let current = "";
  let previous = "";
  let operator = null;

  theDisplay.innerText = "0";

  function calculate(a, b, operator) {
    let x = parseFloat(a);
    let y = parseFloat(b);
    if (operator === "+") return x + y;
    if (operator === "-") return x - y;
    if (operator === "×") return x * y;
    if (operator === "÷") return y === 0 ? "Error" : x / y;
    if (operator === "%") return (x * y) / 100;
  }

  function handleNumberAndDot(symbol) {
    if (symbol === ".") {
      if (!current.includes(".")) current += ".";
    } else {
      current += symbol;
    }
    theDisplay.innerText = current || "0";
  }

  function handleOperator(opSymbol) {
    if (previous && operator && current) {
      previous = String(calculate(previous, current, operator));
      theDisplay.innerText = previous;
      current = "";
    } else if (current) {
      previous = current;
      current = "";
    }
    operator = opSymbol;
  }

  function handleEquals() {
    if (previous && operator && current) {
      const result = calculate(previous, current, operator);
      theDisplay.innerText = result;
      previous = result;
    }
  }

  function handleClear() {
    current = "";
    previous = "";
    operator = "";
    theDisplay.innerText = "0";
  }

  function handleDelete() {
    current = current.slice(0, -1);
    theDisplay.innerText = current || "0";
  }

  function handleInput(symbol) {
    if (!isNaN(symbol) || symbol === ".") {
      handleNumberAndDot(symbol);
    } else if (["÷", "×", "-", "+", "%"].includes(symbol)) {
      handleOperator(symbol);
    } else if (symbol === "=") {
      handleEquals();
    } else if (symbol === "C") {
      handleClear();
    } else if (symbol === "DEL") {
      handleDelete();
    }
  }

  buttonNumbers.map((symbol) => {
    const buttonElement = document.createElement("button");
    buttonElement.textContent = symbol;
    buttonElement.classList.add("btn");

    if (!isNaN(symbol) || symbol === ".") {
      buttonElement.classList.add("number");
    } else if (["÷", "×", "-", "+", "%", "="].includes(symbol)) {
      buttonElement.classList.add("operator");
    } else {
      buttonElement.classList.add("function");
    }

    theButtons.appendChild(buttonElement);

    buttonElement.addEventListener("click", () => {
      handleInput(symbol);
    });
  });
}

calculation();
