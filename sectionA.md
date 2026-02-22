## 1. Introduction to Objects

Objects are collections of key-value pairs.\
Keys are strings or Symbols.\
Values can be any data type including primitives, arrays, functions, or
other objects.

Example:

```js
const person = {
  name: "John",
  age: 30,
  city: "Bangalore",
};
```

---

## 2. Object Creation Methods

### 2.1 Object Literal

Most common and recommended method.

```js
const student = {
  name: "Alice",
  age: 22,
  course: "MERN Stack",
};
```

### 2.2 Object Constructor

```js
const person = new Object();
person.name = "Bob";
person.age = 25;
```

### 2.3 Object.create()

Creates a new object with a specified prototype.

```js
const prototype = {
  greet() {
    console.log("Hello!");
  },
};

const obj = Object.create(prototype);
obj.name = "Charlie";
```

### 2.4 Constructor Function

```js
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const person1 = new Person("David", 28);
```

### 2.5 ES6 Class Syntax

```js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const person2 = new Person("Eve", 30);
```

---

## 3. Accessing Object Properties

### 3.1 Dot Notation

```js
user.name;
```

### 3.2 Bracket Notation

```js
user["name"];
```

Use bracket notation when: - Property name is dynamic - Property name
contains spaces or special characters - Property name is numeric

---

## 4. Adding, Modifying, and Deleting Properties

```js
person.age = 30; // Add
person.name = "Jane"; // Modify
delete person.age; // Delete
```

delete returns true if successful.

---

## 5. Object Methods

Methods are functions stored as object properties.

```js
const calculator = {
  add(a, b) {
    return a + b;
  },
};
```

---

## 6. The this Keyword

In object methods, this refers to the object calling the method.

```js
const person = {
  name: "John",
  greet() {
    console.log(this.name);
  },
};
```

Arrow functions do not bind their own this.

---

## 7. Built-in Object Methods

### 7.1 Object.keys()

Returns array of own enumerable property names.

### 7.2 Object.values()

Returns array of own enumerable property values.

### 7.3 Object.entries()

Returns array of \[key, value\] pairs.

### 7.4 Object.assign()

Copies properties from source to target object. Performs shallow copy.

### 7.5 Object.freeze()

Prevents modification, addition, and deletion of properties.

### 7.6 Object.seal()

Prevents addition and deletion but allows modification of existing
properties.

### 7.7 hasOwnProperty()

Checks if property exists directly on object.

### 7.8 Object.getOwnPropertyNames()

Returns all own properties including non-enumerable ones.

---

## 8. Checking Property Existence

Methods: - obj.hasOwnProperty("prop") - "prop" in obj - obj.prop !==
undefined

Difference: - in checks inherited properties - hasOwnProperty checks
only own properties

---

## 9. Object Destructuring

Extract properties into variables.

```js
const { name, age } = person;
```

### Renaming

```js
const { name: fullName } = person;
```

### Default Values

```js
const { country = "India" } = person;
```

### Rest Operator

```js
const { name, ...rest } = person;
```

---

## 10. Nested Objects

```js
const user = {
  name: "John",
  address: {
    city: "Bangalore",
  },
};
```

Access:

```js
user.address.city;
```

Nested destructuring:

```js
const {
  address: { city },
} = user;
```

---

## 11. Shallow Copy vs Deep Copy

### 11.1 Shallow Copy

Copies only first level. Nested objects remain referenced.

Methods: - Object.assign({}, obj) - { ...obj }

### 11.2 Deep Copy

Creates completely independent copy.

Methods: - JSON.parse(JSON.stringify(obj)) - structuredClone(obj) -
Recursive clone function

---

## 12. Computed Property Names

Dynamic property names using square brackets.

```js
const key = "age";

const person = {
  [key]: 30,
};
```

---

## 13. Object.defineProperty()

Defines property with descriptors.

Descriptors: - value - writable - enumerable - configurable

Example:

```js
Object.defineProperty(obj, "name", {
  value: "John",
  writable: false,
  enumerable: true,
  configurable: false,
});
```

---

## 14. Iterating Over Objects

### 14.1 for...in

Iterates over enumerable properties including inherited ones.

### 14.2 Object.keys()

```js
Object.keys(obj).forEach((key) => {
  console.log(key, obj[key]);
});
```

### 14.3 Object.entries()

```js
for (const [key, value] of Object.entries(obj)) {
  console.log(key, value);
}
```

---

## 15. Prototype and Inheritance

Every object has an internal prototype link.

Prototype chain enables inheritance.

Object.create() allows explicit prototype assignment.

---

## 16. Property Descriptors

Each property has attributes: - value - writable - enumerable -
configurable

Use Object.getOwnPropertyDescriptor() to inspect them.

---

## 17. Object Immutability Concepts

- freeze: complete immutability
- seal: partial immutability
- const prevents reassignment, not mutation

---
