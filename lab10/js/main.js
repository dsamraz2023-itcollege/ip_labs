console.log("=== Завдання 1: Матриця з 1 та 0 розміром n * n ===");
let nMatrix = parseInt(prompt("Завдання 1. Введіть розмір матриці n (наприклад, 5):"), 10);

if (!isNaN(nMatrix) && nMatrix > 0) {
  for (let i = 0; i < nMatrix; i++) {
    let row = "";
    for (let j = 0; j < nMatrix; j++) {
      row += (i + j) % 2 === 0 ? "1" : "0";
    }
    console.log(row);
  }
} else {
  console.log("Некоректне значення n для матриці.");
}


console.log("\n=== Завдання 2: Сума геометричної прогресії ===");
let a = parseFloat(prompt("Завдання 2. Введіть перший елемент a:"));
let r = parseFloat(prompt("Завдання 2. Введіть співвідношення r:"));
let nSeries = parseInt(prompt("Завдання 2. Введіть кількість членів n:"), 10);

if (!isNaN(a) && !isNaN(r) && !isNaN(nSeries) && nSeries > 0) {
  let sum = 0;
  let seriesTerms = [];
  let currentTerm = a;

  for (let i = 0; i < nSeries; i++) {
    seriesTerms.push(currentTerm);
    sum += currentTerm;
    currentTerm *= r;
  }

  console.log("Числовий ряд: " + seriesTerms.join(" + "));
  console.log("Сума ряду S = " + sum);
} else {
  console.log("Некоректні вхідні дані для числового ряду.");
}


console.log("\n=== Завдання 3: Калькулятор у циклі while(true) ===");
while (true) {
  let operation = prompt("Завдання 3. Введіть операцію (+, -, *, /, %) або 'end' для виходу:");

  if (operation === null || operation.trim().toLowerCase() === "end") {
    console.log("Роботу калькулятора завершено.");
    break;
  }

  let num1 = parseFloat(prompt("Введіть перше число:"));
  let num2 = parseFloat(prompt("Введіть друге число:"));

  if (isNaN(num1) || isNaN(num2)) {
    alert("Помилка: введено некоректні числа!");
    continue;
  }

  let result;
  let isValidOperation = true;

  switch (operation.trim()) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        alert("Помилка: ділення на нуль неможливе!");
        isValidOperation = false;
      } else {
        result = num1 / num2;
      }
      break;
    case "%":
      if (num2 === 0) {
        alert("Помилка: остача від ділення на нуль неможлива!");
        isValidOperation = false;
      } else {
        result = num1 % num2;
      }
      break;
    default:
      alert("Невідома операція! Доступні: +, -, *, /, % або end.");
      isValidOperation = false;
  }

  if (isValidOperation) {
    let message = `${num1} ${operation.trim()} ${num2} = ${result}`;
    console.log(message);
    alert(message);
  }
}
