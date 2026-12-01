// let number = prompt("Enter your number: ");
// if (number % 5 ===0 ){

//     console.log("The number is divisible by 5");
// }else {
//     console.log("The number is not divisible by 5");
// }



//practice Question 2

//Write a code which can be give grades to students accordind to their scores
/*
80-100 A+
70-79 A
60-69 B
50-59 C
40-49 D
0-39 F
*/

let marks = prompt("Enter your marks:");

if (marks >= 80 && 100 <=marks){
    console.log("A+");
}else if (marks >= 70 && marks <=79){
    console.log("A");
}else if (marks >= 60 && marks <=69){
    console.log("B");
}else if (marks >= 50 && marks <=59){
    console.log("C");
}else if (marks >= 40 && marks <=49){
    console.log("D");
}else if (marks >= 0 && marks <=39){
    console.log("F");
}else{
    console.log("Invalid marks");
}