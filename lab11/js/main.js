console.log("=== Завдання 1: Іменована функція findMax(a, b) ===");
function findMax(a, b) {
  return a > b ? a : b;
}
console.log("findMax(14, 27) =", findMax(14, 27));
console.log("findMax(-5, -12) =", findMax(-5, -12));


console.log("\n=== Завдання 2: Функціональний вираз subtract(a, b) ===");
const subtract = function(a, b) {
  return a - b;
};
console.log("subtract(25, 9) =", subtract(25, 9));
console.log("subtract(10, 18) =", subtract(10, 18));


console.log("\n=== Завдання 3: Стрілкова функція sqrt(n) ===");
const sqrt = (n) => Math.sqrt(n);
console.log("sqrt(49) =", sqrt(49));
console.log("sqrt(2) =", sqrt(2));


console.log("\n=== Завдання 4: Рекурсивна функція geometricProgression(n, a, r) ===");
function geometricProgression(n, a, r) {
  if (n <= 0) {
    return 0;
  }
  if (n === 1) {
    return a;
  }
  return a * Math.pow(r, n - 1) + geometricProgression(n - 1, a, r);
}
console.log("geometricProgression(4, 2, 3) =", geometricProgression(4, 2, 3));
console.log("geometricProgression(5, 5, 5) =", geometricProgression(5, 5, 5));


console.log("\n=== Завдання 5: Функція-замикання createDivider(divisor) ===");
function createDivider(divisor) {
  return function(number) {
    if (divisor === 0) {
      return "Помилка: ділення на нуль неможливе";
    }
    return number / divisor;
  };
}
const divideByTwo = createDivider(2);
const divideByFive = createDivider(5);
console.log("divideByTwo(18) =", divideByTwo(18));
console.log("divideByFive(45) =", divideByFive(45));


console.log("\n=== Завдання 6*: Функція вищого порядку processSet(set, callback) ===");
function processSet(set, callback) {
  for (const item of set) {
    callback(item);
  }
}
const numbersSet = new Set([2, 4, 6, 8]);
processSet(numbersSet, (value) => {
  console.log(`Елемент множини: ${value}, квадрат: ${value * value}`);
});
