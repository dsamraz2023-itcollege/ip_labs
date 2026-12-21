function StoreEntity(name) {
  this.name = name;
}

StoreEntity.prototype.getInfo = function() {
  return `Сутність магазину: ${this.name}`;
};

StoreEntity.prototype.printInfo = function() {
  console.log(this.getInfo());
};

function Product(name, price, category) {
  StoreEntity.call(this, name);
  this.price = price;
  this.category = category;
}

Product.prototype = Object.create(StoreEntity.prototype);
Product.prototype.constructor = Product;

Product.prototype.getInfo = function() {
  return `Товар: "${this.name}" | Категорія: ${this.category} | Ціна: ${this.price} грн`;
};

function Order(id) {
  StoreEntity.call(this, `Замовлення #${id}`);
  this.id = id;
  this.products = [];
  this.totalAmount = 0;
}

Order.prototype = Object.create(StoreEntity.prototype);
Order.prototype.constructor = Order;

Order.prototype.addProduct = function(product) {
  this.products.push(product);
  this.totalAmount += product.price;
};

Order.prototype.getInfo = function() {
  const itemsList = this.products
    .map((p) => `${p.name} (${p.price} грн)`)
    .join(", ");
  return `${this.name} | Товари: [${itemsList}] | Загальна сума: ${this.totalAmount} грн`;
};

function Customer(name) {
  StoreEntity.call(this, name);
  this.orders = [];
}

Customer.prototype = Object.create(StoreEntity.prototype);
Customer.prototype.constructor = Customer;

Customer.prototype.addOrder = function(order) {
  this.orders.push(order);
};

Customer.prototype.viewOrders = function() {
  console.log(`=== Замовлення клієнта: ${this.name} ===`);
  if (this.orders.length === 0) {
    console.log("Замовлень ще немає.");
    return;
  }
  this.orders.forEach((order) => order.printInfo());
};

const laptop = new Product("Ноутбук Dell", 32000, "Комп'ютери");
const mouse = new Product("Миша Logitech", 1200, "Аксесуари");
const keyboard = new Product("Клавіатура Keychron", 4500, "Аксесуари");

console.log("=== Тестування товарів ===");
laptop.printInfo();
mouse.printInfo();
keyboard.printInfo();

const order1 = new Order(101);
order1.addProduct(laptop);
order1.addProduct(mouse);

const order2 = new Order(102);
order2.addProduct(keyboard);

const customer = new Customer("Олександр Коваленко");
customer.addOrder(order1);
customer.addOrder(order2);

console.log("\n=== Тестування клієнта та замовлень ===");
customer.viewOrders();

console.log("\n=== Перевірка прототипного наслідування ===");
console.log("laptop instanceof Product:", laptop instanceof Product);
console.log("laptop instanceof StoreEntity:", laptop instanceof StoreEntity);
console.log("order1 instanceof Order:", order1 instanceof Order);
console.log("order1 instanceof StoreEntity:", order1 instanceof StoreEntity);
console.log("customer instanceof Customer:", customer instanceof Customer);
console.log("customer instanceof StoreEntity:", customer instanceof StoreEntity);
