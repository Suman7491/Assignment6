const a = {
  name: "Suman",
  details: {
    age: 27,
    skills: ["JS", "React"],
  },
};
console.log(typeof a);

const b = {
  name: "Suman",
  details: {
    age: 27,
    skills: ["JS", "React"],
  },
};

function deepEqual(obj1, obj2) {
  // if (obj1 == obj2) return true;
  if (
    obj1 === null ||
    obj2 === null ||
    typeof obj1 !== "object" ||
    typeof obj2 !== "object"
  ) {
    return false;
  }
  let key1 = Object.keys(obj1);
  let key2 = Object.keys(obj2);
  if (key1.length !== key2.length) return false;
  for (const key of key1) {
    if (!key2.includes(key)) return false;
    if (!deepEqual(obj1[key], obj2[key])) return false;
  }
  return true;
}

console.log(deepEqual(a, b)); // true
