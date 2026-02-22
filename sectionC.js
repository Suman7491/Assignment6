let obj1 = {
  name: "suman",
  id: 1,
};
let obj2 = {
  roll: 123,
  id: 10,
};
function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 }; //shallow Merge
}

//task1.1// console.log(mergeObjects(obj1, obj2));

//task1.2
let objj = {
  name: "suman",
  address: {
    city: "kolkata",
  },
};
let objj2 = {
  name: "suman",
  address: {
    city: "kolkata",
  },
};
function deepEqual(obj1, obj2) {
  if (obj1 === obj2) return true;

  if (
    typeof obj1 !== "object" ||
    obj1 === null ||
    typeof obj2 !== "object" ||
    obj2 === null
  ) {
    return false;
  }

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;

  for (let key of keys1) {
    if (!keys2.includes(key)) return false;

    if (!deepEqual(obj1[key], obj2[key])) {
      return false;
    }
  }

  return true;
}
// console.log(deepEqual(objj, objj2));
//task1.3
function flattenObject(obj, parentKey = "", result = {}) {
  for (let key in obj) {
    const newKey = parentKey ? `${parentKey}.${key}` : key;

    if (
      typeof obj[key] === "object" &&
      obj[key] !== null &&
      !Array.isArray(obj[key])
    ) {
      flattenObject(obj[key], newKey, result);
    } else {
      result[newKey] = obj[key];
    }
  }

  return result;
}
//console.log(FlattenObject(objj))

//task1.4
function groupBy(array, key) {
  return array.reduce((acc, item) => {
    const groupKey = item[key];

    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }

    acc[groupKey].push(item);

    return acc;
  }, {});
}

//task1.5
function objectDiff(obj1, obj2) {
  const diff = {};
  const allKeys = new Set([...Object.keys(obj1), ...Object.keys(obj2)]);

  for (let key of allKeys) {
    const val1 = obj1[key];
    const val2 = obj2[key];

    if (
      typeof val1 === "object" &&
      val1 !== null &&
      typeof val2 === "object" &&
      val2 !== null
    ) {
      const nestedDiff = objectDiff(val1, val2);
      if (Object.keys(nestedDiff).length > 0) {
        diff[key] = nestedDiff;
      }
    } else if (val1 !== val2) {
      diff[key] = { obj1: val1, obj2: val2 };
    }
  }

  return diff;
}

//task2.1
function chunk(array, size) {
  const result = [];

  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }

  return result;
}
// task2.2
function unique(array) {
  const result = [];

  for (let item of array) {
    if (!result.includes(item)) {
      result.push(item);
    }
  }

  return result;
}
//task2.3
function difference(arr1, arr2) {
  const set = new Set(arr2);
  return arr1.filter((item) => !set.has(item));
}
//task2.4
function intersection(arr1, arr2) {
  const set = new Set(arr2);
  return arr1.filter((item) => set.has(item));
}
//task2.5
function flatten(array, depth = 1) {
  const result = [];

  for (let item of array) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...flatten(item, depth - 1));
    } else {
      result.push(item);
    }
  }

  return result;
}

//task3.1
Array.prototype.myMap = function (callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }

  return result;
};
//task3.2
Array.prototype.myFilter = function (callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }

  return result;
};
//task3.3
Array.prototype.myReduce = function (callback, initialValue) {
  let accumulator = initialValue;
  let startIndex = 0;

  if (accumulator === undefined) {
    accumulator = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    accumulator = callback(accumulator, this[i], i, this);
  }

  return accumulator;
};
//task3.4
Array.prototype.myForEach = function (callback) {
  for (let i = 0; i < this.length; i++) {
    callback(this[i], i, this);
  }
};
//task3.5
Array.prototype.myFind = function (callback) {
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      return this[i];
    }
  }

  return undefined;
};
//task4.1
class ShoppingCart {
  constructor() {
    this.items = [];
    this.discount = 0;
  }

  addItem(name, price, quantity = 1) {
    const existingItem = this.items.find((item) => item.name === name);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({ name, price, quantity });
    }
  }

  removeItem(name) {
    this.items = this.items.filter((item) => item.name !== name);
  }

  updateQuantity(name, quantity) {
    const item = this.items.find((item) => item.name === name);
    if (item) {
      item.quantity = quantity;
    }
  }

  calculateTotal() {
    const total = this.items.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    return total - this.discount;
  }

  applyDiscount(code) {
    if (code === "SAVE10") {
      this.discount = this.calculateTotal() * 0.1;
    } else if (code === "SAVE20") {
      this.discount = this.calculateTotal() * 0.2;
    } else {
      console.log("Invalid discount code");
    }
  }

  getSummary() {
    return {
      items: this.items,
      total: this.calculateTotal(),
      discountApplied: this.discount,
    };
  }
}
//const cart = new ShoppingCart();

// cart.addItem("Laptop", 50000, 1);
// cart.addItem("Mouse", 1000, 2);
// cart.applyDiscount("SAVE10");

// console.log(cart.getSummary());
//task4.2
class StudentManager {
  constructor() {
    this.students = [];
  }

  addStudent(name, marks) {
    this.students.push({ name, marks });
  }

  calculateAverage(student) {
    const values = Object.values(student.marks);
    const total = values.reduce((sum, mark) => sum + mark, 0);
    return total / values.length;
  }

  findTopper(subject) {
    let topper = null;
    let highest = -Infinity;

    for (let student of this.students) {
      if (student.marks[subject] > highest) {
        highest = student.marks[subject];
        topper = student.name;
      }
    }

    return topper;
  }

  generateReportCard(name) {
    const student = this.students.find((s) => s.name === name);
    if (!student) return "Student not found";

    return {
      name: student.name,
      marks: student.marks,
      average: this.calculateAverage(student),
      status: this.calculateAverage(student) >= 40 ? "Pass" : "Fail",
    };
  }

  filterPassFail(status = "Pass") {
    return this.students.filter((student) => {
      const avg = this.calculateAverage(student);
      return status === "Pass" ? avg >= 40 : avg < 40;
    });
  }
}
//const manager = new StudentManager();

// manager.addStudent("Suman", { math: 80, science: 75, english: 60 });
// manager.addStudent("John", { math: 35, science: 50, english: 45 });

// console.log(manager.generateReportCard("Suman"));
// console.log(manager.findTopper("math"));
// console.log(manager.filterPassFail("Fail"));
//task-4.3
class Inventory {
  constructor() {
    this.products = [];
  }

  addProduct(id, name, category, price, stock) {
    this.products.push({ id, name, category, price, stock });
  }

  removeProduct(id) {
    this.products = this.products.filter((p) => p.id !== id);
  }

  updateProduct(id, updates) {
    const product = this.products.find((p) => p.id === id);
    if (product) {
      Object.assign(product, updates);
    }
  }

  filterByCategory(category) {
    return this.products.filter((p) => p.category === category);
  }

  filterByPriceRange(min, max) {
    return this.products.filter((p) => p.price >= min && p.price <= max);
  }

  sortBy(field, order = "asc") {
    return [...this.products].sort((a, b) => {
      if (a[field] < b[field]) return order === "asc" ? -1 : 1;
      if (a[field] > b[field]) return order === "asc" ? 1 : -1;
      return 0;
    });
  }

  lowStockAlert() {
    return this.products.filter((p) => p.stock < 10);
  }

  totalInventoryValue() {
    return this.products.reduce((sum, p) => {
      return sum + p.price * p.stock;
    }, 0);
  }
}
//const inventory = new Inventory();
// inventory.addProduct(1, "Laptop", "Electronics", 50000, 5);
// inventory.addProduct(2, "Mouse", "Electronics", 1000, 50);
// inventory.addProduct(3, "Chair", "Furniture", 7000, 8);
// console.log(inventory.lowStockAlert());
// console.log(inventory.totalInventoryValue());
// console.log(inventory.sortBy("price", "desc"));
//task4.4
const users = [
  {
    name: "Suman",
    address: { city: "Pune" },
    orders: [{ amount: 500 }, { amount: 1500 }],
  },
  {
    name: "John",
    address: { city: "Mumbai" },
    orders: [{ amount: 2000 }],
  },
];
function getUniqueCities(users) {
  return [...new Set(users.map((u) => u.address.city))];
}
function getTotalOrderValuePerUser(users) {
  return users.map((user) => ({
    name: user.name,
    total: user.orders.reduce((sum, order) => sum + order.amount, 0),
  }));
}
function usersAboveAmount(users, minAmount) {
  return users.filter((user) => {
    const total = user.orders.reduce((sum, order) => sum + order.amount, 0);
    return total > minAmount;
  });
}
function groupByCity(users) {
  return users.reduce((acc, user) => {
    const city = user.address.city;
    if (!acc[city]) acc[city] = [];
    acc[city].push(user);
    return acc;
  }, {});
}
function generateSummary(users) {
  return users.map((user) => {
    const total = user.orders.reduce((sum, order) => sum + order.amount, 0);
    return {
      name: user.name,
      city: user.address.city,
      totalOrders: user.orders.length,
      totalAmount: total,
    };
  });
}
//task4.5
const employees = [
  { id: 1, name: "John", dept: "IT", salary: 50000 },
  { id: 2, name: "Jane", dept: "HR", salary: 45000 },
  { id: 3, name: "Bob", dept: "IT", salary: 55000 },
];
function averageSalaryByDept(employees) {
  const deptData = {};

  for (let emp of employees) {
    if (!deptData[emp.dept]) {
      deptData[emp.dept] = { total: 0, count: 0 };
    }

    deptData[emp.dept].total += emp.salary;
    deptData[emp.dept].count += 1;
  }

  const result = {};

  for (let dept in deptData) {
    result[dept] = deptData[dept].total / deptData[dept].count;
  }

  return result;
}
function highestPaidByDept(employees) {
  const result = {};

  for (let emp of employees) {
    if (!result[emp.dept] || emp.salary > result[emp.dept].salary) {
      result[emp.dept] = emp;
    }
  }

  return result;
}
function employeeCountByDept(employees) {
  return employees.reduce((acc, emp) => {
    acc[emp.dept] = (acc[emp.dept] || 0) + 1;
    return acc;
  }, {});
}
function totalSalaryExpense(employees) {
  return employees.reduce((sum, emp) => sum + emp.salary, 0);
}
function employeesAboveAverage(employees) {
  const total = employees.reduce((sum, emp) => sum + emp.salary, 0);
  const avg = total / employees.length;

  return employees.filter((emp) => emp.salary > avg);
}
//task-5.1
function createCounter() {
  let count = 0; // 🔒 private variable

  return {
    increment() {
      count++;
    },
    decrement() {
      count--;
    },
    getCount() {
      return count;
    },
  };
}
const counter = createCounter();
counter.increment();
counter.increment();
// console.log(counter.getCount()); // 2
//task-5.2
const Singleton = (function () {
  let instance;

  function createInstance() {
    return {
      value: Math.random(),
    };
  }

  return {
    getInstance() {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    },
  };
})();
const obj11 = Singleton.getInstance();
const obj12 = Singleton.getInstance();

console.log(obj11 === obj12); // true
//task-5.3
const person = {
  greet() {
    return `Hello, my name is ${this.name}`;
  },
};

const student = Object.create(person);
student.name = "Suman";
student.grade = "A";
// console.log(student.greet());
//task-5.4
function createUser(name, password) {
  let _password = password; // private

  function validatePassword(input) {
    return input === _password;
  }

  return {
    name,
    login(inputPassword) {
      if (validatePassword(inputPassword)) {
        return "Login successful";
      }
      return "Invalid password";
    },
  };
}
const user = createUser("Suman", "1234");
// console.log(user.login("1234")); // Login successful
//task-5.5
const CalculatorModule = (function () {
  let result = 0; // private

  function log(message) {
    console.log("Log:", message);
  }

  return {
    add(num) {
      result += num;
      log(`Added ${num}`);
    },
    subtract(num) {
      result -= num;
      log(`Subtracted ${num}`);
    },
    getResult() {
      return result;
    },
  };
})();
// CalculatorModule.add(10);
// CalculatorModule.subtract(3);
// console.log(CalculatorModule.getResult()); // 7
