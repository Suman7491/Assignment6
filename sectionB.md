# B.1 What Are Arrays?

Arrays are ordered collections of values. They can hold multiple values
of any type.

``` javascript
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, "hello", true, { name: "John" }, [1, 2]];
```

# B.2 Array Creation Methods

``` javascript
// Method 1: Array literal
const arr1 = [1, 2, 3];

// Method 2: Array constructor
const arr2 = new Array(1, 2, 3);

// Method 3: Array.of()
const arr3 = Array.of(1, 2, 3);

// Method 4: Array.from()
const arr4 = Array.from("hello");
const arr5 = Array.from({ length: 3 }, (_, i) => i);
```

# B.3 Accessing Array Elements

``` javascript
const fruits = ["apple", "banana", "orange"];

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[fruits.length - 1]);
```

# B.4 Array Properties

``` javascript
const arr = [1, 2, 3, 4, 5];

console.log(arr.length);

arr.length = 3;
console.log(arr);
```

# B.5 Array Methods - Complete Reference

## B.5.1 Adding and Removing Elements

-   push()
-   pop()
-   unshift()
-   shift()
-   splice()

## B.5.2 Searching Elements

-   indexOf()
-   lastIndexOf()
-   includes()
-   find()
-   findIndex()
-   some()
-   every()

## B.5.3 Transformation Methods

-   map()
-   filter()
-   reduce()
-   reduceRight()
-   forEach()

## B.5.4 Sorting and Reversing

-   sort()
    -   Default converts elements to strings and sorts
    -   For ascending numbers: (a, b) =\> a - b
    -   For descending numbers: (a, b) =\> b - a
    -   For objects: compare based on property
-   reverse()

## B.5.5 Extraction and Combination

-   slice()
-   concat()
-   join()
-   flat()
-   flatMap()

## B.5.6 String Conversion

-   toString()

# B.6 Array Destructuring

Topics to practice:

-   Basic destructuring
-   Skipping elements
-   Rest operator
-   Default values
-   Swapping variables

``` javascript
const arr = [1, 2, 3, 4];

const [a, b] = arr;
const [, second] = arr;
const [first, ...rest] = arr;
const [x = 10] = [];
let m = 1, n = 2;
[m, n] = [n, m];
```

# B.7 Spread Operator with Arrays

Use spread operator for:

-   Combining arrays
-   Copying arrays
-   Adding elements
-   Function arguments

``` javascript
const arr1 = [1, 2];
const arr2 = [3, 4];

const combined = [...arr1, ...arr2];
const copy = [...arr1];
const extended = [...arr1, 5];

function sum(a, b, c) {
  return a + b + c;
}

const nums = [1, 2, 3];
sum(...nums);
```

# B.8 Multi-dimensional Arrays

``` javascript
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log(matrix[0][0]);
console.log(matrix[1][2]);

for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    console.log(matrix[i][j]);
  }
}
```

# B.9 Array Method Chaining

Practice chaining methods:

-   Combine filter(), map(), reduce()
-   Order matters
-   Each method returns a new array except reduce()

``` javascript
const numbers = [1, 2, 3, 4, 5];

const result = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 2)
  .reduce((acc, curr) => acc + curr, 0);
```

# B.10 Array Performance Considerations

  Method       Time Complexity
  ------------ -----------------
  push()       O(1)
  pop()        O(1)
  shift()      O(n)
  unshift()    O(n)
  splice()     O(n)
  indexOf()    O(n)
  includes()   O(n)
  find()       O(n)
  map()        O(n)
  filter()     O(n)
  reduce()     O(n)
  sort()       O(n log n)
