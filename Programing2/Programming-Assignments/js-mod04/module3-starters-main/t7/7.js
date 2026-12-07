'use strict';

const trigger = document.querySelector('#trigger');
const targetImg = document.querySelector('#target');

trigger.addEventListener('mouseover', function () {
  targetImg.src = 'picB.jpg';
});

trigger.addEventListener('mouseout', function () {
  targetImg.src = 'picA.jpg';
});
