1.  An object is a collection of key-value pairs used to store related
    data and functionality.
2.  Using object literal {}, new Object(), constructor functions,
    Object.create(), classes.
3.  Dot notation uses fixed property names. Bracket notation allows
    dynamic property names.
4.  obj.newProp = value;
5.  delete obj.property;
6.  It returns true if deletion succeeds, false otherwise.
7.  obj.property is static. obj\["property"\] allows dynamic or
    special-character keys.
8.  Yes. They are converted to strings. Access via obj\[1\] or
    obj\["1"\].
9.  Functions defined inside objects.
10. this refers to the object calling the method.
11. Returns an array of own enumerable property names.
12. Returns an array of own enumerable property values.
13. Returns an array of \[key, value\] pairs.
14. Using "property" in obj or obj.hasOwnProperty("property").
15. in checks own + inherited. hasOwnProperty checks only own.
16. Dynamic property names using \[expression\].
17. Extracting properties into variables.
18. const { oldName: newName } = obj;
19. Assign fallback values during destructuring.
20. Collects remaining properties into a new object.

21. Shallow copy copies references. Deep copy copies nested objects.
22. Object.assign({}, obj) or { ...obj }.
23. JSON.parse(JSON.stringify(obj)) or structuredClone().
24. Copies properties from source to target object.
25. Creates shallow copy using { ...obj }.
26. Prevents modification, addition, deletion of properties.
27. Seal prevents add/delete. Freeze prevents all modifications.
28. Check if object is frozen or sealed.
29. Metadata about object properties.
30. Defines or modifies property with descriptors.
31. Properties visible during iteration.
32. Properties that can be modified.
33. Properties that can be deleted or reconfigured.
34. for...in, Object.keys(), Object.entries().
35. Iterates over enumerable properties including inherited.
36. Use Object.keys() or hasOwnProperty().
37. Returns all own property names including non-enumerable.
38. Returns descriptor object of a property.
39. Chain of object inheritance via prototype.
40. Creates object with specified prototype.

41. { b: 2 }
42. 456 (object keys converted to "\[object Object\]")
43. { x: 3, y: 2 }
44. undefined (this lost in function reference)
45. 3 (shallow copy)
46. { a: 1 }
47. { b: 2, c: 3 }
48. John (writable false)
49. a, a (keys converted to strings)
50. undefined (arrow function does not bind this)
51. Returns undefined.
52. Use structuredClone() or recursive deep copy.
53. Object.keys() returns own keys only. for...in includes inherited.
54. Use Object.keys(), Object.values(), Object.entries().
55. Use reduce to build object.
56. Special methods to control property access.
57. Use Object.defineProperty with enumerable: false.
58. No significant performance difference.
59. Object.keys(obj).length === 0.
60. Similar to === but handles NaN and -0 differently.

# JavaScript Array Interview Answers

1.  Ordered collection of values.
2.  \[\], new Array().
3.  Using index: arr\[0\].
4.  Returns number of elements.
5.  push adds end. unshift adds beginning.
6.  pop removes end. shift removes beginning.
7.  Adds/removes elements at specific index.
8.  slice returns new array. splice modifies original.
9.  Merges arrays.
10. Converts array to string.
11. Returns first index of element.
12. Returns true if element exists.
13. indexOf returns index. includes returns boolean.
14. Reverses array in place.
15. Sorts array in place.
16. Extract values into variables.
17. \[a, b\] = \[b, a\];
18. Expands elements using ....
19. \[...arr\].
20. Arrays inside arrays.

21. Transforms each element.
22. Filters elements based on condition.
23. Reduces array to single value.
24. forEach does not return new array. map does.
25. First matching element.
26. Index of first match.
27. find returns single item. filter returns array.
28. Returns true if at least one matches.
29. Returns true if all match.
30. some checks any. every checks all.
31. Needs compare function (a,b)=\>a-b.
32. Use sort with compare function.
33. Flattens nested arrays.
34. Maps then flattens one level.
35. flatMap combines both operations.
36. Use Set.
37. Use concat or spread.
38. Converts iterable to array.
39. Creates array from arguments.
40. Array(length).fill(value).

41. \[1,2,3,4\]
42. \[2,4,6,8,10\], original unchanged.
43. \[2,4\]
44. 15
45. 11, undefined
46. \[10,100,25,40,5\] (string sort)
47. 24
48. \[1,2,3,4\]
49. \[1,2,\[3,\[4\]\]\], \[1,2,3,\[4\]\]
50. {25:"John",30:"Jane"}
51. Implement using loop and callback execution.
52. Implement using loop and conditional push.
53. Implement using accumulator logic.
54. O(n).
55. Recursive function.
56. Math.max(...arr).
57. Math.min(...arr).
58. arr.reduce((a,b)=\>a+b,0).
59. Use reduce to count.
60. arr.filter(Boolean).
