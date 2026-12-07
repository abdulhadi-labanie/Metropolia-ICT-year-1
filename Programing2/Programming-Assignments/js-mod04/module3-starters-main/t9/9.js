'use strict';

const calcInput = document.querySelector('#calculation');
const startBtn = document.querySelector('#start');
const resultP = document.querySelector('#result');

startBtn.addEventListener('click', function () {
    const text = calcInput.value;
    let answer = 0;

    if (text.includes('+')) {
        const parts = text.split('+');
        answer = Number(parts[0]) + Number(parts[1]);
    } else if (text.includes('*')) {
        const parts = text.split('*');
        answer = Number(parts[0]) * Number(parts[1]);
    } else if (text.includes('/')) {
        const parts = text.split('/');
        answer = Number(parts[0]) / Number(parts[1]);
    } else if (text.includes('-')) {
        const parts = text.split('-');
        answer = Number(parts[0]) - Number(parts[1]);
    }

  resultP.innerText = answer;
});