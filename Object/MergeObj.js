const obj1 = {
  name: "Suman",
  details: {
    age: 27,
    skills: {
      js: true,
    },
  },
};

const obj2 = {
  details: {
    age: 28,
    city: "Bangalore",
  },
};
function mergeObject(obj1, obj2) {
  let temp = { ...obj1 };
  for (let key in obj2) {
    if (
      obj1[key] instanceof Object &&
      key in obj1 &&
      obj2[key] instanceof Object
    ) {
      temp[key] = mergeObject(obj1[key], obj2[key]);
    } else {
      temp[key] = obj2[key];
    }
  }
  return temp;
}
let result = mergeObject(obj1, obj1);
console.log(result);
