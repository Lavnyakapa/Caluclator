// =====================================================
// DISPLAY
// =====================================================

const display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let pendingUnary = "";
let justCalculated = false;


// =====================================================
// CURRENT MODE
// =====================================================

let currentModeName = "Standard";
let currentMode = null;


// =====================================================
// HISTORY
// =====================================================

const historyButton =
  document.getElementById("historyBtn");

const historyBox =
  document.getElementById("history");

const historyList =
  document.getElementById("historyList");


if (historyButton && historyBox) {

  historyButton.addEventListener(
    "click",
    function () {

      if (historyBox.style.display === "block") {

        historyBox.style.display = "none";

      } else {

        historyBox.style.display = "block";

      }

    }
  );

}


// =====================================================
// ADD TO HISTORY
// =====================================================

function addToHistory(calculation, mode = currentModeName) {

  if (!historyList) {
    return;
  }

  const historyItem =
    document.createElement("div");

  historyItem.classList.add(
    "history-item"
  );

  // Mode name
  const modeTitle =
    document.createElement("div");

  modeTitle.style.fontWeight = "bold";
  modeTitle.style.textAlign = "left";
  modeTitle.style.marginBottom = "4px";

  modeTitle.textContent = mode;

  // Calculation
  const calculationText =
    document.createElement("div");

  calculationText.textContent =
    calculation;

  historyItem.appendChild(modeTitle);
  historyItem.appendChild(calculationText);

  historyList.prepend(historyItem);
}


// =====================================================
// CHANGE MODE NAME
// =====================================================

function setCurrentMode(mode) {

  currentModeName = mode;

  // Change browser tab title
  document.title = mode;

  // Change header text
  const standardHeader =
    document.querySelector(".standard");

  if (standardHeader) {

    standardHeader.textContent = mode;

  }

}


// =====================================================
// UPDATE DISPLAY
// =====================================================

function updateDisplay() {

  if (pendingUnary !== "") {

    let currentNumber =
      operator === ""
        ? firstNumber
        : secondNumber;


    if (pendingUnary === "1/x") {

      display.textContent =
        "1/(" + currentNumber + ")";

    }

    else if (pendingUnary === "x²") {

      display.textContent =
        currentNumber + "²";

    }

    else if (pendingUnary === "²√x") {

      display.textContent =
        "√(" + currentNumber + ")";

    }

    else if (pendingUnary === "%") {

      display.textContent =
        currentNumber + "%";

    }

    return;
  }


  if (operator === "") {

    if (firstNumber === "") {

      display.textContent = "0";

    } else {

      display.textContent =
        firstNumber;

    }

  }

  else {

    if (secondNumber === "") {

      display.textContent =
        firstNumber +
        " " +
        operator;

    }

    else {

      display.textContent =
        firstNumber +
        " " +
        operator +
        " " +
        secondNumber;

    }

  }

}


// =====================================================
// NUMBER BUTTONS
// =====================================================

document
  .querySelectorAll(".number")
  .forEach(function (button) {

    button.addEventListener(
      "click",
      function () {

        const value =
          button.textContent.trim();


        if (justCalculated) {

          firstNumber = "";
          secondNumber = "";
          operator = "";
          pendingUnary = "";

          justCalculated = false;

        }


        if (pendingUnary !== "") {

          pendingUnary = "";

          firstNumber = "";
          secondNumber = "";
          operator = "";

        }


        // DECIMAL
        if (value === ".") {

          if (operator === "") {

            if (!firstNumber.includes(".")) {

              if (firstNumber === "") {

                firstNumber = "0.";

              } else {

                firstNumber += ".";

              }

            }

          }

          else {

            if (!secondNumber.includes(".")) {

              if (secondNumber === "") {

                secondNumber = "0.";

              } else {

                secondNumber += ".";

              }

            }

          }

          updateDisplay();

          return;
        }


        // FIRST NUMBER
        if (operator === "") {

          firstNumber += value;

        }

        // SECOND NUMBER
        else {

          secondNumber += value;

        }


        updateDisplay();

      }
    );

  });


// =====================================================
// OPERATOR BUTTONS
// =====================================================

document
  .querySelectorAll(".operator")
  .forEach(function (button) {

    button.addEventListener(
      "click",
      function () {

        const newOperator =
          button.textContent.trim();


        if (pendingUnary !== "") {

          calculate();

        }


        if (firstNumber === "") {

          return;

        }


        if (justCalculated) {

          operator = newOperator;

          secondNumber = "";

          pendingUnary = "";

          justCalculated = false;

          updateDisplay();

          return;

        }


        if (secondNumber === "") {

          operator = newOperator;

          updateDisplay();

          return;

        }


        if (
          operator !== "" &&
          secondNumber !== ""
        ) {

          calculate();

        }


        operator = newOperator;

        secondNumber = "";

        pendingUnary = "";

        justCalculated = false;

        updateDisplay();

      }
    );

  });


// =====================================================
// EQUALS
// =====================================================

const equalsButton =
  document.querySelector(".equals");


if (equalsButton) {

  equalsButton.addEventListener(
    "click",
    function () {

      if (pendingUnary !== "") {

        calculate();

        return;

      }


      if (
        firstNumber === "" ||
        secondNumber === "" ||
        operator === ""
      ) {

        return;

      }


      calculate();

    }
  );

}


// =====================================================
// CALCULATE
// =====================================================

function calculate() {

  // ===================================================
  // UNARY
  // ===================================================

  if (pendingUnary !== "") {

    let targetNumber;
    let targetType;


    if (operator !== "") {

      targetNumber = secondNumber;
      targetType = "second";

    }

    else {

      targetNumber = firstNumber;
      targetType = "first";

    }


    if (targetNumber === "") {

      return;

    }


    const number =
      Number(targetNumber);

    let result;
    let expression;


    // 1/x
    if (pendingUnary === "1/x") {

      if (number === 0) {

        display.textContent =
          "Cannot divide by 0";

        return;

      }

      result =
        1 / number;

      expression =
        "1/(" +
        targetNumber +
        ")";

    }


    // x²
    else if (pendingUnary === "x²") {

      result =
        number * number;

      expression =
        targetNumber + "²";

    }


    // √x
    else if (pendingUnary === "²√x") {

      if (number < 0) {

        display.textContent =
          "Invalid input";

        return;

      }

      result =
        Math.sqrt(number);

      expression =
        "√(" +
        targetNumber +
        ")";

    }


    // %
    else if (pendingUnary === "%") {

      result =
        number / 100;

      expression =
        targetNumber + "%";

    }


    addToHistory(
      expression +
      " = " +
      result,
      "Standard"
    );


    if (targetType === "second") {

      secondNumber =
        String(result);

      display.textContent =
        firstNumber +
        " " +
        operator +
        " " +
        result;

      pendingUnary = "";

      justCalculated = false;

    }

    else {

      firstNumber =
        String(result);

      secondNumber = "";

      operator = "";

      display.textContent =
        result;

      pendingUnary = "";

      justCalculated = true;

    }

    return;
  }


  // ===================================================
  // NORMAL OPERATIONS
  // ===================================================

  const num1 =
    Number(firstNumber);

  const num2 =
    Number(secondNumber);

  let result;


  const expression =
    firstNumber +
    " " +
    operator +
    " " +
    secondNumber;


  if (operator === "+") {

    result =
      num1 + num2;

  }

  else if (
    operator === "−" ||
    operator === "-"
  ) {

    result =
      num1 - num2;

  }

  else if (operator === "×") {

    result =
      num1 * num2;

  }

  else if (operator === "÷") {

    if (num2 === 0) {

      display.textContent =
        "Cannot divide by 0";

      firstNumber = "";
      secondNumber = "";
      operator = "";
      pendingUnary = "";
      justCalculated = false;

      return;

    }

    result =
      num1 / num2;

  }


  addToHistory(
    expression +
    " = " +
    result,
    "Standard"
  );


  display.textContent =
    result;

  firstNumber =
    String(result);

  secondNumber = "";

  operator = "";

  pendingUnary = "";

  justCalculated = true;

}


// =====================================================
// CLEAR
// =====================================================

const clearButton =
  document.querySelector(".clear");


if (clearButton) {

  clearButton.addEventListener(
    "click",
    function () {

      firstNumber = "";
      secondNumber = "";
      operator = "";
      pendingUnary = "";
      justCalculated = false;

      display.textContent = "0";

    }
  );

}


// =====================================================
// CE
// =====================================================

const buttons =
  document.querySelectorAll(".row button");


buttons.forEach(function (button) {

  if (
    button.textContent.trim() === "CE"
  ) {

    button.addEventListener(
      "click",
      function () {

        if (pendingUnary !== "") {

          pendingUnary = "";

          updateDisplay();

          return;

        }


        if (operator === "") {

          firstNumber = "";

        }

        else {

          secondNumber = "";

        }


        updateDisplay();

      }
    );

  }

});


// =====================================================
// BACKSPACE
// =====================================================

buttons.forEach(function (button) {

  if (
    button.textContent.trim() === "⌫"
  ) {

    button.addEventListener(
      "click",
      function () {

        if (pendingUnary !== "") {

          pendingUnary = "";

          updateDisplay();

          return;

        }


        if (operator === "") {

          firstNumber =
            firstNumber.slice(0, -1);

        }

        else {

          secondNumber =
            secondNumber.slice(0, -1);

        }


        updateDisplay();

      }
    );

  }

});


// =====================================================
// +/-
// =====================================================

buttons.forEach(function (button) {

  if (
    button.textContent.trim() === "+/−"
  ) {

    button.addEventListener(
      "click",
      function () {

        if (operator === "") {

          if (firstNumber !== "") {

            firstNumber =
              String(
                Number(firstNumber) * -1
              );

          }

        }

        else {

          if (secondNumber !== "") {

            secondNumber =
              String(
                Number(secondNumber) * -1
              );

          }

        }


        updateDisplay();

      }
    );

  }

});


// =====================================================
// PERCENT / 1/x / x² / √x
// =====================================================

buttons.forEach(function (button) {

  const value =
    button.textContent.trim();


  // PERCENT
  if (value === "%") {

    button.addEventListener(
      "click",
      function () {

        const currentNumber =
          operator === ""
            ? firstNumber
            : secondNumber;


        if (currentNumber === "") {

          return;

        }


        pendingUnary = "%";

        updateDisplay();

      }
    );

  }


  // 1/x
  else if (value === "1/x") {

    button.addEventListener(
      "click",
      function () {

        const currentNumber =
          operator === ""
            ? firstNumber
            : secondNumber;


        if (currentNumber === "") {

          return;

        }


        pendingUnary = "1/x";

        updateDisplay();

      }
    );

  }


  // x²
  else if (
    value === "x²" ||
    value === "x2"
  ) {

    button.addEventListener(
      "click",
      function () {

        const currentNumber =
          operator === ""
            ? firstNumber
            : secondNumber;


        if (currentNumber === "") {

          return;

        }


        pendingUnary = "x²";

        updateDisplay();

      }
    );

  }


  // √x
  else if (
    value === "√x" ||
    value === "²√x" ||
    value === "2√x" ||
    value.includes("√")
  ) {

    button.addEventListener(
      "click",
      function () {

        const currentNumber =
          operator === ""
            ? firstNumber
            : secondNumber;


        if (currentNumber === "") {

          return;

        }


        pendingUnary = "²√x";

        updateDisplay();

      }
    );

  }

});


// =====================================================
// MENU BUTTON
// =====================================================

const menuBtn =
  document.getElementById("menuBtn");

const sidebar =
  document.getElementById("sidebar");


if (menuBtn && sidebar) {

  menuBtn.addEventListener(
    "click",
    function () {

      sidebar.classList.toggle("open");

    }
  );

}


// =====================================================
// STANDARD CALCULATOR ELEMENTS
// =====================================================

const standardElements = [];


// IMPORTANT:
// Hide the complete display container,
// not only #display.

const displayContainer =
  document.querySelector(".display-container");

const memoryButtons =
  document.querySelector(".memory-buttons");

const calculatorRows =
  document.querySelectorAll(".row");


if (displayContainer) {

  standardElements.push(
    displayContainer
  );

}


if (memoryButtons) {

  standardElements.push(
    memoryButtons
  );

}


calculatorRows.forEach(function (row) {

  standardElements.push(row);

});


// =====================================================
// HIDE STANDARD CALCULATOR
// =====================================================

function hideStandardCalculator() {

  standardElements.forEach(
    function (element) {

      element.style.display = "none";

    }
  );

}


// =====================================================
// SHOW STANDARD CALCULATOR
// =====================================================

function showStandardCalculator() {

  if (currentMode) {

    currentMode.remove();

    currentMode = null;

  }


  standardElements.forEach(
    function (element) {

      if (
        element.classList.contains(
          "memory-buttons"
        )
      ) {

        element.style.display = "flex";

      }

      else if (
        element.classList.contains(
          "display-container"
        )
      ) {

        element.style.display = "flex";

      }

      else {

        element.style.display = "flex";

      }

    }
  );

}


// =====================================================
// CREATE MODE CONTAINER
// =====================================================

function createModeContainer() {

  if (currentMode) {

    currentMode.remove();

    currentMode = null;

  }


  hideStandardCalculator();


  const container =
    document.createElement("div");

  container.className =
    "mode-content";


  currentMode =
    container;


  // Put mode content in main calculator area
  const calculatorContainer =
    document.querySelector(
      ".calculator-container"
    );


  if (calculatorContainer) {

    calculatorContainer.appendChild(
      container
    );

  }

  else {

    document.body.appendChild(
      container
    );

  }


  return container;

}


// =====================================================
// STANDARD
// =====================================================

function showStandard() {

  setCurrentMode("Standard");

  showStandardCalculator();

}


// =====================================================
// SCIENTIFIC
// =====================================================

function showScientific() {

  setCurrentMode("Scientific");


  const container =
    createModeContainer();


  const title =
    document.createElement("h2");

  title.textContent =
    "Scientific Calculator";

  container.appendChild(title);


  const input =
    document.createElement("input");

  input.type =
    "number";

  input.placeholder =
    "Enter value";

  container.appendChild(input);


  const result =
    document.createElement("div");

  result.style.margin =
    "15px 0";

  result.style.fontSize =
    "20px";

  container.appendChild(result);


  const scientificButtons = [
    "sin",
    "cos",
    "tan",
    "log",
    "ln",
    "√",
    "x²",
    "π"
  ];


  scientificButtons.forEach(
    function (name) {

      const button =
        document.createElement("button");

      button.textContent =
        name;


      button.addEventListener(
        "click",
        function () {

          let value =
            Number(input.value);

          let answer;


          if (name === "sin") {

            answer =
              Math.sin(value);

          }

          else if (name === "cos") {

            answer =
              Math.cos(value);

          }

          else if (name === "tan") {

            answer =
              Math.tan(value);

          }

          else if (name === "log") {

            answer =
              Math.log10(value);

          }

          else if (name === "ln") {

            answer =
              Math.log(value);

          }

          else if (name === "√") {

            answer =
              Math.sqrt(value);

          }

          else if (name === "x²") {

            answer =
              value * value;

          }

          else if (name === "π") {

            answer =
              Math.PI;

            input.value =
              Math.PI;

          }


          if (answer !== undefined) {

            result.textContent =
              answer;


            addToHistory(
              name +
              "(" +
              value +
              ") = " +
              answer,
              "Scientific"
            );

          }

        }
      );


      container.appendChild(button);

    }
  );

}


// =====================================================
// GRAPHING
// =====================================================

function showGraphing() {

  setCurrentMode("Graphing");


  const container =
    createModeContainer();


  const title =
    document.createElement("h2");

  title.textContent =
    "Graphing Calculator";

  container.appendChild(title);


  const input =
    document.createElement("input");

  input.type =
    "text";

  input.placeholder =
    "Example: x*x or 2*x+3 or sin(x)";

  input.style.width =
    "300px";

  container.appendChild(input);


  const button =
    document.createElement("button");

  button.textContent =
    "Draw Graph";

  container.appendChild(button);


  const canvas =
    document.createElement("canvas");

  canvas.width = 600;
  canvas.height = 400;

  canvas.style.border =
    "1px solid black";

  container.appendChild(canvas);


  const ctx =
    canvas.getContext("2d");


  button.addEventListener(
    "click",
    function () {

      const equation =
        input.value.trim();


      if (equation === "") {

        alert(
          "Please enter an equation."
        );

        return;

      }


      ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );


      const centerX =
        canvas.width / 2;

      const centerY =
        canvas.height / 2;

      const scaleX = 30;
      const scaleY = 30;


      // GRID
      ctx.beginPath();

      ctx.strokeStyle =
        "#dddddd";

      ctx.lineWidth = 1;


      for (
        let x = 0;
        x <= canvas.width;
        x += scaleX
      ) {

        ctx.moveTo(x, 0);

        ctx.lineTo(
          x,
          canvas.height
        );

      }


      for (
        let y = 0;
        y <= canvas.height;
        y += scaleY
      ) {

        ctx.moveTo(0, y);

        ctx.lineTo(
          canvas.width,
          y
        );

      }


      ctx.stroke();


      // AXES
      ctx.beginPath();

      ctx.strokeStyle =
        "black";

      ctx.lineWidth = 2;


      ctx.moveTo(
        0,
        centerY
      );

      ctx.lineTo(
        canvas.width,
        centerY
      );


      ctx.moveTo(
        centerX,
        0
      );

      ctx.lineTo(
        centerX,
        canvas.height
      );


      ctx.stroke();


      // PREPARE EQUATION
      let expression =
        equation.toLowerCase();


      expression =
        expression.replace(
          /^y\s*=\s*/,
          ""
        );


      expression =
        expression.replace(
          /\s+/g,
          ""
        );


      expression =
        expression.replace(
          /\^/g,
          "**"
        );


      expression =
        expression.replace(
          /sin\(/g,
          "Math.sin("
        );


      expression =
        expression.replace(
          /cos\(/g,
          "Math.cos("
        );


      expression =
        expression.replace(
          /tan\(/g,
          "Math.tan("
        );


      expression =
        expression.replace(
          /sqrt\(/g,
          "Math.sqrt("
        );


      expression =
        expression.replace(
          /abs\(/g,
          "Math.abs("
        );


      expression =
        expression.replace(
          /log\(/g,
          "Math.log10("
        );


      expression =
        expression.replace(
          /ln\(/g,
          "Math.log("
        );


      expression =
        expression.replace(
          /pi/g,
          "Math.PI"
        );


      function calculateY(x) {

        try {

          return Function(
            "x",
            "return " +
            expression
          )(x);

        }

        catch (error) {

          return NaN;

        }

      }


      // DRAW GRAPH
      ctx.beginPath();

      ctx.strokeStyle =
        "blue";

      ctx.lineWidth = 2;


      let firstPoint = true;


      for (
        let x = -10;
        x <= 10;
        x += 0.01
      ) {

        const y =
          calculateY(x);


        if (!Number.isFinite(y)) {

          firstPoint = true;

          continue;

        }


        const canvasX =
          centerX +
          x * scaleX;


        const canvasY =
          centerY -
          y * scaleY;


        if (
          canvasY < -10000 ||
          canvasY > 10000
        ) {

          firstPoint = true;

          continue;

        }


        if (firstPoint) {

          ctx.moveTo(
            canvasX,
            canvasY
          );

          firstPoint = false;

        }

        else {

          ctx.lineTo(
            canvasX,
            canvasY
          );

        }

      }


      ctx.stroke();


      // SAVE GRAPHING ACTION
      addToHistory(
        "y = " +
        equation,
        "Graphing"
      );

    }
  );

}


// =====================================================
// PROGRAMMER
// =====================================================

function showProgrammer() {

  setCurrentMode("Programmer");


  const container =
    createModeContainer();


  const title =
    document.createElement("h2");

  title.textContent =
    "Programmer Calculator";

  container.appendChild(title);


  const input =
    document.createElement("input");

  input.type =
    "number";

  input.placeholder =
    "Enter decimal number";

  container.appendChild(input);


  const button =
    document.createElement("button");

  button.textContent =
    "Convert";

  container.appendChild(button);


  const result =
    document.createElement("div");

  result.style.marginTop =
    "15px";

  container.appendChild(result);


  button.addEventListener(
    "click",
    function () {

      if (input.value === "") {

        return;

      }


      const number =
        Number(input.value);


      result.innerHTML =
        "Binary: " +
        number.toString(2) +
        "<br>" +

        "Octal: " +
        number.toString(8) +
        "<br>" +

        "Decimal: " +
        number +
        "<br>" +

        "Hexadecimal: " +
        number
          .toString(16)
          .toUpperCase();


      addToHistory(
        "Decimal " +
        number +
        " → Binary " +
        number.toString(2),
        "Programmer"
      );

    }
  );

}


// =====================================================
// DATE CALCULATION
// =====================================================

function showDateCalculation() {

  setCurrentMode("Date calculation");


  const container =
    createModeContainer();


  const title =
    document.createElement("h2");

  title.textContent =
    "Date Calculation";

  container.appendChild(title);


  const date1 =
    document.createElement("input");

  date1.type =
    "date";

  container.appendChild(date1);


  const date2 =
    document.createElement("input");

  date2.type =
    "date";

  container.appendChild(date2);


  const button =
    document.createElement("button");

  button.textContent =
    "Calculate Difference";

  container.appendChild(button);


  const result =
    document.createElement("div");

  result.style.marginTop =
    "15px";

  container.appendChild(result);


  button.addEventListener(
    "click",
    function () {

      if (
        !date1.value ||
        !date2.value
      ) {

        result.textContent =
          "Please select both dates.";

        return;

      }


      const first =
        new Date(date1.value);


      const second =
        new Date(date2.value);


      const difference =
        Math.abs(
          second - first
        );


      const days =
        difference /
        (1000 * 60 * 60 * 24);


      result.textContent =
        "Difference: " +
        days +
        " days";


      addToHistory(
        date1.value +
        " → " +
        date2.value +
        " = " +
        days +
        " days",
        "Date calculation"
      );

    }
  );

}


// =====================================================
// CONVERTER
// =====================================================

function showConverter(type) {

  setCurrentMode(type);


  const container =
    createModeContainer();


  const title =
    document.createElement("h2");

  title.textContent =
    type + " Converter";

  container.appendChild(title);


  const input =
    document.createElement("input");

  input.type =
    "number";

  input.placeholder =
    "Enter value";

  container.appendChild(input);


  const from =
    document.createElement("select");


  const to =
    document.createElement("select");


  const units =
    getUnits(type);


  units.forEach(
    function (unit) {

      const option1 =
        document.createElement("option");

      option1.value =
        unit;

      option1.textContent =
        unit;

      from.appendChild(option1);


      const option2 =
        document.createElement("option");

      option2.value =
        unit;

      option2.textContent =
        unit;

      to.appendChild(option2);

    }
  );


  container.appendChild(from);

  container.appendChild(to);


  const button =
    document.createElement("button");

  button.textContent =
    "Convert";

  container.appendChild(button);


  const result =
    document.createElement("div");

  result.style.marginTop =
    "15px";

  container.appendChild(result);


  button.addEventListener(
    "click",
    function () {

      if (input.value === "") {

        result.textContent =
          "Please enter a value.";

        return;

      }


      const value =
        Number(input.value);


      const answer =
        convertValue(
          type,
          value,
          from.value,
          to.value
        );


      result.textContent =
        answer +
        " " +
        to.value;


      addToHistory(
        value +
        " " +
        from.value +
        " = " +
        answer +
        " " +
        to.value,
        type
      );

    }
  );

}


// =====================================================
// UNITS
// =====================================================

function getUnits(type) {

  if (type === "Volume") {

    return [
      "Liter",
      "Milliliter",
      "Gallon"
    ];

  }


  if (type === "Length") {

    return [
      "Meter",
      "Kilometer",
      "Centimeter",
      "Foot",
      "Inch"
    ];

  }


  if (type === "Weight and mass") {

    return [
      "Kilogram",
      "Gram",
      "Pound",
      "Ounce"
    ];

  }


  if (type === "Temperature") {

    return [
      "Celsius",
      "Fahrenheit",
      "Kelvin"
    ];

  }


  if (type === "Energy") {

    return [
      "Joule",
      "Kilojoule",
      "Calorie"
    ];

  }


  if (type === "Area") {

    return [
      "Square meter",
      "Square kilometer",
      "Square foot"
    ];

  }


  if (type === "Speed") {

    return [
      "m/s",
      "km/h",
      "mph"
    ];

  }


  if (type === "Time") {

    return [
      "Second",
      "Minute",
      "Hour",
      "Day"
    ];

  }


  if (type === "Power") {

    return [
      "Watt",
      "Kilowatt",
      "Horsepower"
    ];

  }


  if (type === "Data") {

    return [
      "Byte",
      "KB",
      "MB",
      "GB",
      "TB"
    ];

  }


  if (type === "Pressure") {

    return [
      "Pascal",
      "Kilopascal",
      "Bar",
      "PSI"
    ];

  }


  if (type === "Angle") {

    return [
      "Degree",
      "Radian",
      "Gradian"
    ];

  }


  if (type === "Currency") {

    return [
      "USD",
      "EUR",
      "INR",
      "GBP"
    ];

  }


  return [];

}


// =====================================================
// CONVERSION ENGINE
// =====================================================

function convertValue(
  type,
  value,
  from,
  to
) {

  if (from === to) {

    return value;

  }


  // TEMPERATURE
  if (type === "Temperature") {

    let celsius;


    if (from === "Celsius") {

      celsius = value;

    }

    else if (from === "Fahrenheit") {

      celsius =
        (value - 32) * 5 / 9;

    }

    else if (from === "Kelvin") {

      celsius =
        value - 273.15;

    }


    if (to === "Celsius") {

      return celsius;

    }


    if (to === "Fahrenheit") {

      return (
        celsius * 9 / 5 + 32
      );

    }


    if (to === "Kelvin") {

      return (
        celsius + 273.15
      );

    }

  }


  // LENGTH
  if (type === "Length") {

    const meter = {

      "Meter": 1,
      "Kilometer": 1000,
      "Centimeter": 0.01,
      "Foot": 0.3048,
      "Inch": 0.0254

    };


    return (
      value *
      meter[from] /
      meter[to]
    );

  }


  // WEIGHT
  if (type === "Weight and mass") {

    const kg = {

      "Kilogram": 1,
      "Gram": 0.001,
      "Pound": 0.45359237,
      "Ounce": 0.0283495

    };


    return (
      value *
      kg[from] /
      kg[to]
    );

  }


  // VOLUME
  if (type === "Volume") {

    const liter = {

      "Liter": 1,
      "Milliliter": 0.001,
      "Gallon": 3.78541

    };


    return (
      value *
      liter[from] /
      liter[to]
    );

  }


  // TIME
  if (type === "Time") {

    const second = {

      "Second": 1,
      "Minute": 60,
      "Hour": 3600,
      "Day": 86400

    };


    return (
      value *
      second[from] /
      second[to]
    );

  }


  // SPEED
  if (type === "Speed") {

    const ms = {

      "m/s": 1,
      "km/h": 0.277778,
      "mph": 0.44704

    };


    return (
      value *
      ms[from] /
      ms[to]
    );

  }


  // POWER
  if (type === "Power") {

    const watt = {

      "Watt": 1,
      "Kilowatt": 1000,
      "Horsepower": 745.7

    };


    return (
      value *
      watt[from] /
      watt[to]
    );

  }


  // DATA
  if (type === "Data") {

    const bytes = {

      "Byte": 1,
      "KB": 1024,
      "MB": 1024 * 1024,
      "GB": 1024 * 1024 * 1024,
      "TB":
        1024 *
        1024 *
        1024 *
        1024

    };


    return (
      value *
      bytes[from] /
      bytes[to]
    );

  }


  // PRESSURE
  if (type === "Pressure") {

    const pascal = {

      "Pascal": 1,
      "Kilopascal": 1000,
      "Bar": 100000,
      "PSI": 6894.757

    };


    return (
      value *
      pascal[from] /
      pascal[to]
    );

  }


  // ANGLE
  if (type === "Angle") {

    let degree;


    if (from === "Degree") {

      degree = value;

    }

    else if (from === "Radian") {

      degree =
        value * 180 / Math.PI;

    }

    else if (from === "Gradian") {

      degree =
        value * 0.9;

    }


    if (to === "Degree") {

      return degree;

    }


    if (to === "Radian") {

      return (
        degree * Math.PI / 180
      );

    }


    if (to === "Gradian") {

      return (
        degree / 0.9
      );

    }

  }


  // AREA
  if (type === "Area") {

    const squareMeter = {

      "Square meter": 1,
      "Square kilometer": 1000000,
      "Square foot": 0.092903

    };


    return (
      value *
      squareMeter[from] /
      squareMeter[to]
    );

  }


  // ENERGY
  if (type === "Energy") {

    const joule = {

      "Joule": 1,
      "Kilojoule": 1000,
      "Calorie": 4.184

    };


    return (
      value *
      joule[from] /
      joule[to]
    );

  }


  // CURRENCY
  if (type === "Currency") {

    const usd = {

      "USD": 1,
      "EUR": 0.92,
      "INR": 83,
      "GBP": 0.79

    };


    return (
      value *
      usd[to] /
      usd[from]
    );

  }


  return value;

}


// =====================================================
// SETTINGS
// =====================================================

function showSettings() {

  setCurrentMode("Settings");


  const container =
    createModeContainer();


  const title =
    document.createElement("h2");

  title.textContent =
    "Settings";

  container.appendChild(title);


  const text =
    document.createElement("p");

  text.textContent =
    "Calculator settings";

  container.appendChild(text);


  const darkButton =
    document.createElement("button");

  darkButton.textContent =
    "Dark Mode";

  container.appendChild(darkButton);


  const lightButton =
    document.createElement("button");

  lightButton.textContent =
    "Light Mode";

  container.appendChild(lightButton);


  darkButton.addEventListener(
    "click",
    function () {

      document.body.style.backgroundColor =
        "#222";

      document.body.style.color =
        "white";

    }
  );


  lightButton.addEventListener(
    "click",
    function () {

      document.body.style.backgroundColor =
        "#F7F2F0";

      document.body.style.color =
        "black";

    }
  );

}


// =====================================================
// SIDEBAR ITEMS
// =====================================================

const menuItems =
  document.querySelectorAll(
    ".menu-item"
  );


menuItems.forEach(
  function (item) {

    item.addEventListener(
      "click",
      function (event) {

        // Do not trigger menu item
        // when clicking ↗
        if (
          event.target.classList.contains(
            "minimize"
          )
        ) {

          return;

        }


        let modeElement = null;


        const children =
          item.querySelectorAll(
            ":scope > span"
          );


        children.forEach(
          function (span) {

            if (
              !span.classList.contains(
                "icon"
              ) &&
              !span.classList.contains(
                "minimize"
              ) &&
              !modeElement
            ) {

              modeElement = span;

            }

          }
        );


        if (!modeElement) {

          return;

        }


        const mode =
          modeElement.textContent.trim();


        // Active menu
        menuItems.forEach(
          function (menuItem) {

            menuItem.classList.remove(
              "active"
            );

          }
        );


        item.classList.add(
          "active"
        );


        // Close sidebar
        if (sidebar) {

          sidebar.classList.remove(
            "open"
          );

        }


        // ===============================
        // MODES
        // ===============================

        if (mode === "Standard") {

          showStandard();

        }

        else if (mode === "Scientific") {

          showScientific();

        }

        else if (mode === "Graphing") {

          showGraphing();

        }

        else if (mode === "Programmer") {

          showProgrammer();

        }

        else if (
          mode === "Date calculation"
        ) {

          showDateCalculation();

        }

        else if (
          mode === "Currency" ||
          mode === "Volume" ||
          mode === "Length" ||
          mode === "Weight and mass" ||
          mode === "Temperature" ||
          mode === "Energy" ||
          mode === "Area" ||
          mode === "Speed" ||
          mode === "Time" ||
          mode === "Power" ||
          mode === "Data" ||
          mode === "Pressure" ||
          mode === "Angle"
        ) {

          showConverter(mode);

        }

        else if (
          mode === "Settings"
        ) {

          showSettings();

        }

      }
    );

  }
);


// =====================================================
// INITIAL STATE
// =====================================================

showStandard();


// =====================================================
// STANDARD ACTIVE BY DEFAULT
// =====================================================

menuItems.forEach(
  function (item) {

    const modeElement =
      Array.from(
        item.querySelectorAll(
          ":scope > span"
        )
      ).find(
        function (span) {

          return (
            !span.classList.contains(
              "icon"
            ) &&
            !span.classList.contains(
              "minimize"
            )
          );

        }
      );


    if (
      modeElement &&
      modeElement.textContent.trim() ===
      "Standard"
    ) {

      item.classList.add(
        "active"
      );

    }

  }
);


// =====================================================
// MINIMIZE / MAXIMIZE
// =====================================================

const minimizeBtn =
  document.getElementById(
    "minimizeBtn"
  );


if (minimizeBtn) {

  minimizeBtn.addEventListener(
    "click",
    function (event) {

      event.stopPropagation();


      const calculatorElements =
        document.querySelectorAll(
          ".memory-buttons, .display-container, .row"
        );


      calculatorElements.forEach(
        function (element) {

          if (
            element.style.display ===
            "none"
          ) {

            element.style.display = "";

          }

          else {

            element.style.display =
              "none";

          }

        }
      );

    }
  );

}
