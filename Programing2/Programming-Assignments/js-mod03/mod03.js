"use strict";

function task3_1() {
    let numsArray = []

    for(let i= 1; i<=5; i++)
    {
        let num = prompt("Enter a number " + i + ":");

        numsArray.push(num);
    }

    let nums_str = "";
    for(let i= 5; i>=1; i--)
    {
        console.log(i+". Number = " + numsArray[i-1]);
        nums_str += (i+". Number = " + numsArray[i-1] + "<br>");
    }
    
    document.querySelector("#target3_1").innerHTML = nums_str;
}

function task3_2() {
    const count = Number(prompt('Number of participants:'));
    const names = [];

    for (let i = 0; i < count; i++) 
    {
    names.push(prompt(`Name of participant ${i + 1}:`));
    }

    names.sort();

    const target = document.querySelector("#target3_2");
    target.innerHTML = "";

    const ol = document.createElement('ol');
    for (const name of names) {
        const li = document.createElement('li');
        li.innerText = name;
        ol.appendChild(li);
    }

    target.appendChild(ol);
}

function task3_3() {
    const dogs = [];

    for (let i = 0; i < 6; i++) 
    {
        dogs.push(prompt(`Enter dog name ${i + 1}:`));
    }

    dogs.sort().reverse();

    const target = document.querySelector("#target3_3");
    target.innerHTML = "";

    const ul = document.createElement('ul');
    for (const dog of dogs) 
    {
        const li = document.createElement('li');

        li.innerText = dog;
        ul.appendChild(li);
    }

    target.appendChild(ul);
}

function task3_4() {
    const nums = [];
    while (true) 
    {
        const n = Number(prompt('Enter a number (0 to stop):'));
        if (n === 0) break;
        nums.push(n);
    }

    nums.sort((a, b) => b - a);

    let nums_str = "";
    for (const n of nums) 
    {
        console.log(n);
        nums_str += (n + "<br>");
    }
    document.querySelector("#target3_4").innerHTML = nums_str;
}

function task3_5() {

    //document.querySelector("#target3_5").innerHTML = 
}

function task3_6() {

    //document.querySelector("#target3_6").innerHTML = 
}

function task3_7() {

    //document.querySelector("#target3_7").innerHTML = 
}


function concat(arr) {
  let result = '';
  for (const item of arr) {
    result += item;
  }
  return result;
}

function task3_8() {
    const band = ['Johnny', 'DeeDee', 'Joey', 'Marky'];
    document.querySelector("#target3_8").innerText = concat(band);
}

function even(arr) {
    const evens = [];

    for (const num of arr) {
        if (num % 2 === 0) {
            evens.push(num);
        }
    }

    return evens;
}

function task3_9() {
    const original = [2, 7, 4];
    const result = even(original);

    console.log('Original:', original);
    document.querySelector("#target3_9_original").innerHTML = 'Original: ' + original
    console.log('Even:', result);
    document.querySelector("#target3_9_even").innerHTML = 'Even: ' + result
}

function task3_10() {

    //document.querySelector("#target3_10").innerHTML = 
}


document.querySelector("#button1").addEventListener("click", task3_1);
document.querySelector("#button2").addEventListener("click", task3_2);
document.querySelector("#button3").addEventListener("click", task3_3);
document.querySelector("#button4").addEventListener("click", task3_4);
document.querySelector("#button5").addEventListener("click", task3_5);
document.querySelector("#button6").addEventListener("click", task3_6);
document.querySelector("#button7").addEventListener("click", task3_7);
document.querySelector("#button8").addEventListener("click", task3_8);
document.querySelector("#button9").addEventListener("click", task3_9);
document.querySelector("#button10").addEventListener("click", task3_10);
