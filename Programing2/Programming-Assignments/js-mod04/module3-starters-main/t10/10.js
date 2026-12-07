'use strict';

const form = document.querySelector('#source');
const firstNameInput = document.querySelector('input[name="fName"]');
const lastNameInput = document.querySelector('input[name="lName"]');
const targetP = document.querySelector('#target');

form.addEventListener('submit', function (evt) {
    evt.preventDefault();
    targetP.innerText = 'Your name is ' + firstNameInput.value + ' ' + lastNameInput.value;
});
