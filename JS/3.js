// function show() {
//   console.log("Hello");
// }
// show();

// function sum() {
//   console.log("10 + 5 =", 10 + 5);
// }
// sum()

// function sum(a, b) {
//   console.log("a + b =", a + b);
// }
// sum(19, 11);

// function sum(a, b) {
//   return a + b;
// }
// const res = sum(50, 9);
// console.log(res);

// function resPower(n) {
//   if (n === 1) return 1;
//   return n * resPower(n - 1);
// }
// const res = resPower(5);
// console.log(res);

// const sum = (a, b) => {
//   console.log("a + b =", a + b);
// };
// sum(50,50)

// (function () {
//   console.log("10 + 50 =", 10 + 50);
// })();

// const a = 10;
// console.log("Global Scope.",a);

function outerFun() {
  //   console.log("Outer fun.", a);
//   const b = 10;
//   console.log("Ouert fun. ", b);

  function innerFun() {
    // console.log("Inner fun.", a);
    // console.log("Inner fun. ", b);
    const c = 100;
    console.log("Inner fun. ", c);
  }
//   console.log("Outer fun. ", c);
  innerFun();
}
outerFun();
// console.log("Inner fun. ", b);