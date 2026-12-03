//Operators and Conditional Statements'
let a = 8;
let b = 9;

console.log(a + b); // Addition

console.log(a * b); // Multiplication

console.log(a / b ** 4); // Division

//Assignment Operators
let c = 7;
console.log(c); // Assignment

console.log(c += 3); // Addition Assignment c = 10
//c = c + 3
console.log(c -= 2); // Subtraction Assignment c = 8
//c = c - 2
console.log(c *= 4); // Multiplication Assignment c = 32

console.log(c **= 4); // Multiplication Assignment


//c = c * 4
console.log(c /= 2); // Division Assignment
//c = c / 2
//Comparison Operators
let d = 5;
let e = 10;

console.log(d == e); // Equal to

console.log(d != e); // Not Equal to

console.log(d > e); // Greater than

console.log(d < e); // Less than

console.log(d >= e); // Greater than or equal to

console.log(d <= e); // Less than or equal to

console.log(d === e); // Strict Equal to

console.log(d !== e); // Strict Not Equal to


//Logical Operators
let f = true;
let g = false;

console.log(f && g); // Logical AND
//dono condition true hoga to hi true return karega otherwise false return karega

console.log(f || g); // Logical OR
//dono me se koi ek condition true hoga to hi true return karega otherwise false return karega

console.log(!f); // Logical NOT
//true ko false aur false ko true return karega




//Conditional Statements
//To implement conditional statements in JavaScript, we can use if, else if, and else statements. Here's an example:
let age = 18;

if (age >= 18) {
  console.log("You are an adult.");
} else if (age >= 13) {
  console.log("You are a teenager.");
} else {
  console.log("You are a child.");
}

//example of switch statement
let day = 6;

switch (day) {
  case 1:
    console.log("Monday");
    break;

  case 2:
    console.log("Tuesday");
    break;

  case 3:
    console.log("Wednesday");
    break;

  case 4:
    console.log("Thursday");
    break;


  case 5:
    console.log("friday");
    break;

  case 6:
    console.log("Saturday");
    break;

  case 7:
    console.log("Sunday");
    break;

  default:
    console.log("Invalid day");
}

//example 2
let marks = 88;
let grade = marks >= 90 ? "Ä+" : "A";

// this type of conditional statement is called ternary operator. It is a shorthand way of writing an if-else statement. The syntax is: condition ? value_if_true : value_if_false

console.log(grade); // Output: A