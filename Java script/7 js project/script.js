let city = prompt ("Enter the Your city name?");
if(city == "karachi");{
  alert("Welcome to the city of lights");  
}

let gender = prompt("Enter your gender (male/feamle):");

if (gender.toLowerCase() === "male"){
  alert("Good Morning sir");
} else if (gender.toLowerCase() === "female"){
  alert("Good Morning ma'am");
} else {
  alert("Good morning!");
}

let signal = prompt("Enter traffic signal (Red/Green/Yellow):");
if (signal.toLowerCase() === "red"){
  alert ("Must Stop");
}else if (signal.toLowerCase() === "green"){
  alert("Move now");
}
else if(signal.toLowerCase() === "yellow"){
  alert("Ready to move");
}

let Fuel = parseFloat(prompt("Enter remaining Feul in Leters"));
if (Fuel < 0.25) {
  alert("Please refill the fuel in your car");
} else {
  alert("You have enough fuel");
}

var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}
var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}
var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
if (true){
alert("True");
}
if (false){
alert("False");
}

let sub1 = parseInt(prompt("Enter marks obtained in Subject 1:"))
let sub2 = parseInt(prompt("Enter marks obtained in Subject 2:"))
let sub3 = parseInt(prompt("Enter marks obtained in Subject 3:"))
let totalMarks = parseInt(prompt("Enter total Marks"))

let obtainedMarks = sub1 + sub2 + sub3;

let percentage = (obtainedMarks / totalMarks) *100;

let grade = "";
    if(percentage >= 80){
        grade="A+";
    }else if(percentage >= 70){
        grade="A";
    }else if(percentage >= 60){
        grade="B";
    }else if(percentage >= 50){
        grade="C";
    }else if(percentage >= 40){
        grade="D";
    }else if(percentage >= 33){
        grade="E";
    }else{
        grade="F";
    } 
    
document.write("<h2>Marks Sheet</h2>"); 
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");

let secretNumber = Math.floor(Math.random() * 10) + 1;
let guess = parseInt(prompt("Guess the secret number (1-10):"))

if(guess === secretNumber) {
  alert("Bingo! Correct answer");
}else if(guess + 1 === secretNumber){
  alert("Close enough to the correct answer");
}else{
  alert("Wrong guess! The secret number was " + secretNumber);
}