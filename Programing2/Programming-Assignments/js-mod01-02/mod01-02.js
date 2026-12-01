"use strict";

function task1_1()
{
    console.log("I'm printing to console!");
}

function task1_2()
{
    const name = prompt("Enter your name :");

    document.querySelector("#target1_2").innerHTML = "Hello, " + name + "!"
}


function task1_3()
{
    let number1 = prompt("Enter number 1 :");
    let number2 = prompt("Enter number 2 :");

    number1 = parseInt(number1)
    number2 = parseInt(number2)
    document.querySelector("#target1_3").innerHTML = 
    "Sum: " + number1 + " + " + number2 +" = " + (number1+number2) + ", " +
    "Product : " + number1 + " * " + number2 + " = " + (number1*number2) + ", " +
    "Average : " + number1 + " and " + number2 + " = " + (number1+number2)/2
}


function getRandomArbitrary(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function task1_4()
{
    const name = prompt("Enter your name :");

    const number = getRandomArbitrary(1,4);

    switch (number)
    {
        case 1:
            document.querySelector("#target1_4").innerHTML = "Hello, " + name + ", You are Gryffindor"
            break;
        case 2:
            document.querySelector("#target1_4").innerHTML = "Hello, " + name + ", You are Slytherin"
            break;
        case 3:
            document.querySelector("#target1_4").innerHTML = "Hello, " + name + ", You are Hufflepuff"
            break;
        case 4:
            document.querySelector("#target1_4").innerHTML = "Hello, " + name + ", You are Ravenclaw"
            break;

        default:
            console.log("Invalid cabin class.");        
    }
}


function isLeapYear(year) {
    if (year % 400 === 0) {
        return true;
    }
    else if (year % 100 === 0) {
        return false;
    }
    else if (year % 4 === 0) {
        return true;
    }
    else {
        return false;
    }
}


function task1_5() {
    const year = parseInt(prompt("Enter a year:"));

    if (isLeapYear(year)) {
        document.querySelector("#target1_5").innerHTML =
            year + " is a leap year.";
    }
    else {
        document.querySelector("#target1_5").innerHTML =
            year + " is not a leap year.";
    }
}


function task1_6() {
    const answer = confirm("Should I calculate the square root?");

    if (answer) {
        const number = prompt("Enter your number :");

        if(number <= 0)
        {
            document.querySelector("#target1_6").innerHTML =
            "The square root of a negative number " + number + " is not defined";
        }
        else if (number > 0)
        {
            const result = Math.sqrt(number);

            document.querySelector("#target1_6").innerHTML =
                "The square root of " + number + " is " + result;
        }
        else{
            document.querySelector("#target1_6").innerHTML =
            "[!] The square root of a number " + number + " is not defined";
        }

    }
    else {
        document.querySelector("#target1_6").innerHTML =
            year + " is not a leap year.";
    }
}


function task1_7() {

    const rolls = parseInt(prompt("How many times do you want to roll the dice?"));

    let sum = 0;
    let strRollsNums = "";

    for (let i = 0; i < rolls; i++) {

        const dice = Math.floor(Math.random() * 6) + 1;
        if(i < rolls -1)
        {
            strRollsNums += dice + " + "
        }
        else
        {
            strRollsNums += dice
        }

        sum = sum + dice;
    }

    document.querySelector("#target1_7").innerHTML =
        "The sum of dice rolls is: " + strRollsNums + " = " + sum;
}


function task1_8() {
    const startYear = Number(prompt('Enter the start year:'));
    const endYear = Number(prompt('Enter the end year:'));

    let html = '<ul>\n';

    for (let year = startYear; year <= endYear; year++) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        html += `  <li>${year}</li>\n`;
    }
    }

    html += '</ul>';

    document.querySelector("#target1_8").innerHTML = html
}


function task2_1(){
    const number = Number(prompt('Enter a number to ceck is prime:'));

    if (number <= 1) {
        document.querySelector("#target2_1").innerHTML =
            "[!] The number " + number + " is not a prime number.";
        return;
    }

    if(number === 2){
        document.querySelector("#target2_1").innerHTML = "The number " + number + " is prime number.";
        return
    }

    if(number % 2 === 0){
        document.querySelector("#target2_1").innerHTML = "[!] The number " + number + " is not prime number.";
        return
    }

    let M = Math.sqrt(number);
    for(let counter = 3; counter <= M; counter += 2){
        if (number % counter === 0)
        {
            document.querySelector("#target2_1").innerHTML = "[!] The number " + number + " is not prime number.";
            return
        }
    }

    document.querySelector("#target2_1").innerHTML = "The number " + number + " is prime number.";
    return
}


function task2_2(){
    const numDice = Number(prompt('Enter the number of dice:'));
    const targetSum = Number(prompt('Enter the target sum of eye numbers:'));

    const simulations = 10000;
    let hits = 0;

    for (let i = 0; i < simulations; i++) {
        let currentSum = 0;

        for (let d = 0; d < numDice; d++) {
            const dieRoll = Math.floor(Math.random() * 6) + 1;
            currentSum += dieRoll;
        }

        if (currentSum === targetSum) {
            hits++;
        }
    }

    const probability = (hits / simulations) * 100;

    document.querySelector('#target2_2').innerText =
  `Probability to get sum ${targetSum} with ${numDice} dice is ${probability.toFixed(2)}%`;
}

document.querySelector("#button1").addEventListener("click", task1_1);

document.querySelector("#button2").addEventListener("click", task1_2);

document.querySelector("#button3").addEventListener("click", task1_3);

document.querySelector("#button4").addEventListener("click", task1_4);

document.querySelector("#button5").addEventListener("click", task1_5);

document.querySelector("#button6").addEventListener("click", task1_6);

document.querySelector("#button7").addEventListener("click", task1_7);

document.querySelector("#button8").addEventListener("click", task1_8);

document.querySelector("#button2_1").addEventListener("click", task2_1);

document.querySelector("#button2_2").addEventListener("click", task2_2);
