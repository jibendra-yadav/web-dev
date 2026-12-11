// let fullName= prompt("Enter Your Full Name: ");
// let nameLen = fullName.length;
// let username= "@" + fullName + nameLen;
// console.log("Your Username is:", username);

// gameNum = 69;
// userNum = prompt("Guess the Number 1-100");
// while (userNum != gameNum){
//     userNum = prompt("Thats a Wrong Guess, Do it again!");

// }

// console.log("Congratulation You Won!!!");

// let num= prompt("Enter the Number");
// if (num % 5 == 0 ){
//     console.log(num," is Multiple by 5");
// }
// else {
//     console.log(num," is Not Multiple by 5");
// }
// console.log("Orewa");

// const product = {
//   Name: "Ball Pen",
//   Rating: 4 / 5,
//   Offer: 5,
//   price: 270,
// };

// const profile = {
//   name: "Alt Gamer",
//   username: "@altgamer557",
//   videos: 120,
//   subscribers: 4972,
//   Bio: "Wsp",
// };

// let marks = [23, 25, 75, 68, 27, 37]
// let sum = 0;
// for (let mark of marks){
// sum += mark;
// }
// let avg = sum/marks.length;
// console.log(`The Average Mark is ${avg}`);

// function vowelCount(str) {
//   let count = 0;
//   for (const char of str) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       count++;
//     }
//   }
//   console.log(count);
// }

// const countVow = (str) => {
//   let count = 0;
//   for (const char of str) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       count++;
//     }
//   }
//   console.log(count);
// };

// //sq of number

// let num = [12,412, 16, 124]

// num.forEach((num) => {
//   console.log(num*num);
// });

// filter marks above 90

// let marks = [50, 40, 61, 95, 97, 99]
// let highMarks = marks.filter ((val) => {
//   return val >= 90;

// }
// )

// for array up to user's input

// n = prompt("Enter the Number: ");
// let arr = [];
// for (let i = 1; i <= n; i++) {
//   arr[i - 1] = i;
// }
// console.log(arr);

// const sum = arr.reduce((prev, curr) => {
//   return prev + curr;
// });
// console.log(sum);

// const product = arr.reduce((res, inp) => {
//   return res * inp;
// });
// console.log(product);

// console.log("BloxFruitsValue");
// // let= array = prompt("Input the Result of the Survey");

// let y = Symbol("Hello!");
// console.log(y);

// const arrs = prompt("Enter the Name of The Subject: ");
// from now on we should have any other doubt in the mind then we shouldnt excpect it to the leauge

// let newBtn = document.createElement("button");
// newBtn.innerText = "Click Me";
// newBtn.style.backgroundColor = "red";
// newBtn.style.color = "white";

// document.querySelector("body").prepend(newBtn);

// let paara = document.querySelector(".Paara");
// let newPaara = document.createAttribute("p");
// newPaara.style.color = "blue";

// paara.classList.add("newPaara");

let modebtn = document.querySelector("#mode");
let body = document.querySelector("body");
let Currmode = "light";

modebtn.addEventListener("click", () => {
  if (Currmode === "light") {
    Currmode = "dark";
    body.classList.add("dark");
    // body.classList.remove("light");
  } else {
    Currmode = "light";
    // body.classList.add("light");
    body.classList.remove("dark");
  }
});
