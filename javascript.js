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


let marks = [23, 25, 75, 68, 27, 37]
let sum = 0;
for (let mark of marks){
sum += mark;
}
let avg = sum/marks.length;
console.log(`The Average Mark is ${avg}`);
