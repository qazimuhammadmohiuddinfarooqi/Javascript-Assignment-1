// Q1. Alert
// Write a JavaScript program that displays "Welcome to JavaScript" using the alert() function.

alert ("Welcome to JavaScript");

// Q2. Alert with Variable
// Create a variable called studentName, store your name in it, and display your name using alert().

var student_name = "Mohiuddin farooqi";  

alert(student_name);

// Q3. var
// Create two variables, firstName and lastName, using the var keyword. Store your first and last name and display both in the console.

var first_name = "Nohiuddin";
var last_name = "Farooqi";

console.log(first_name,last_name);

// Q4. let
// Create a variable called age using let. First assign it the value 15, then change it to 16. Display the updated value in the console.

let age =15;
age =16;
console.log(age);

// Q5. const
// Create a variable called country using const. Store your country name in it and display it using console.log().

const country = "Pakistan";
console.log(country);

// Q6. Prompt
// Write a program that asks the user to enter their name using prompt(). Display a welcome message using alert().

var user_name = prompt("Please enter yourn ame:");
alert("welcome " + user_name + " to our website");

// Q7. Prompt with Numbers
// Ask the user to enter two numbers using prompt(). Calculate their sum and display the result in the console.

var num1 = parseFloat(prompt("Please enter the first number:"));
var num2 = parseFloat(prompt("Please enter the second number:"));
var sum = num1 + num2;
console.log("The sum of " + num1 + " and " + num2 + " is: " + sum);

// Q8. Arithmetic Operators
// Create two variables, a = 20 and b = 10. Perform the following operations and display their results using console.log():

// Addition

// Subtraction

// Multiplication

// Division

var a = 20;
var b = 10;

console.log("Addition: " + (a + b));
console.log("Subtraction: " + (a - b));
console.log("Multiplication: " + (a * b));
console.log("Division: " + (a / b));

// Q9. Modulus Operator
// Ask the user to enter a number using prompt(). Use the modulus (%) operator to find the remainder when the number is divided by 2.

var number = parseFloat(prompt("Please enter a number:"));
var remainder = number % 2;
console.log("The remainder when " + number + " is divided by 2 is: " + remainder);

// Q10. Mini Calculator
// Create a simple calculator using prompt(). Ask the user to enter two numbers and perform the following operations:

// Addition

// Subtraction

// Multiplication

// Division

// Display all results using console.log().

var num1 = parseFloat(prompt("Please enter the first number:"));
var num2 = parseFloat(prompt("Please enter the second number:"));
console.log("Addition: " + (num1 + num2));
console.log("Subtraction: " + (num1 - num2));
console.log("Multiplication: " + (num1 * num2));
console.log("Division: " + (num1 / num2));