const tech = { name: "JavaScript", version: 20 };

// console.log(tech);
// console.log(Object.keys(tech));
// console.log(Object.values(tech));
// console.log(typeof(tech));

// for (let key in tech) {
//   console.log(key, ":", tech[key]);
// }

// Object.seal(tech)
// Object.freeze(tech)
// tech.year = 1995
// tech.version = 25
// delete tech.name
// console.log(tech);

// console.log(typeof(tech));

// const objToStr = JSON.stringify(tech)

// console.log(typeof(objToStr));
// console.log(objToStr);

// const strToObj = JSON.parse(objToStr)

// console.log(typeof(strToObj));
// console.log(strToObj);

// const objToArr = Object.entries(tech)

// console.log(objToArr);
//  console.log(typeof(objToArr));

const employee = {
  name: "Rahul",
  age: 20,
  marks: 85,
  display: function () {
    console.log(`Name: ${this.name} age: ${this.age} marks: ${this.marks}`);
  },
};
employee.display();
