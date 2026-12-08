// ==========================================
// Завдання 1: Hoisting (підняття змінних)
// ==========================================
console.log("--- Завдання 1 ---");

console.log(a); // undefined — оголошення var піднімається на початок області видимості та ініціалізується значенням undefined
var a = 10;

try {
  console.log(b); // ReferenceError: Cannot access 'b' before initialization — let потрапляє у Temporal Dead Zone (TDZ)
} catch (error) {
  console.log(error.name + ": " + error.message);
}
let b = 20;

try {
  console.log(c); // ReferenceError: Cannot access 'c' before initialization — const також перебуває у Temporal Dead Zone до рядка оголошення
} catch (error) {
  console.log(error.name + ": " + error.message);
}
const c = 30;


// ==========================================
// Завдання 2: Область видимості змінних (Scope)
// ==========================================
console.log("--- Завдання 2 ---");

function testScope() {
  if (true) {
    var x = 5;   // Функціональна область видимості — доступна в усій функції testScope()
    let y = 10;  // Блокова область видимості — доступна лише всередині блоку if {}
    const z = 15; // Блокова область видимості — доступна лише всередині блоку if {}
  }

  console.log(x); // 5 — змінна var виходить за межі блоку if

  try {
    console.log(y); // ReferenceError: y is not defined — let недоступна за межами блоку if
  } catch (error) {
    console.log(error.name + ": " + error.message);
  }

  try {
    console.log(z); // ReferenceError: z is not defined — const недоступна за межами блоку if
  } catch (error) {
    console.log(error.name + ": " + error.message);
  }
}

testScope();


// ==========================================
// Завдання 3: Приведення типів (Type Coercion)
// ==========================================
console.log("--- Завдання 3 ---");

console.log(5 + "5");        // "55" — оператор + при наявності рядка виконує конкатенацію (число 5 приводиться до рядка "5")
console.log("5" - 2);        // 3 — оператор - працює лише з числами, тому рядок "5" приводиться до числа 5
console.log(true + false);   // 1 — true приводиться до 1, false до 0 (1 + 0 = 1)
console.log(null + 1);       // 1 — при числовому перетворенні null стає 0 (0 + 1 = 1)
console.log(undefined + 1);  // NaN — undefined при числовому перетворенні дає NaN (Not-a-Number)
console.log(0 == false);     // true — нестроге порівняння виконує приведення типів (false приводиться до 0)
console.log(0 === false);    // false — строге порівняння перевіряє і значення, і тип даних (number !== boolean)


// ==========================================
// Завдання 4: Робота з const та Object.freeze()
// ==========================================
console.log("--- Завдання 4 ---");

// 1. Зміна властивостей об'єкта, оголошеного через const
const person = {
  name: "John",
  age: 30
};

person.age = 31;          // Спрацює: const захищає посилання на об'єкт, але не його внутрішні властивості
person.city = "New York"; // Спрацює: додавання нової властивості дозволено
console.log(person);      // { name: "John", age: 31, city: "New York" }

try {
  person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable — переприсвоїти саму змінну const не можна
} catch (error) {
  console.log(error.name + ": " + error.message);
}

// 2. Використання Object.freeze() для повної незмінності об'єкта
Object.freeze(person);
person.age = 40;          // Ігнорується (або TypeError у strict mode) — об'єкт заморожено
person.country = "USA";   // Не додасться
delete person.name;       // Не видалиться
console.log(person);      // { name: "John", age: 31, city: "New York" } — об'єкт залишився без змін


// ==========================================
// Завдання 5: Функція визначення типу даних
// ==========================================
console.log("--- Завдання 5 ---");

function checkType(value) {
  return typeof value;
}

console.log(checkType(10));        // "number"
console.log(checkType("Hello"));   // "string"
console.log(checkType(null));      // "object" (історична особливість оператора typeof у JavaScript)
