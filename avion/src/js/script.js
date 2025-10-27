let pageMax = document.querySelector("body").offsetWidth;
let avionMax = document.querySelector(".avion").offsetWidth;

import { animate } from 'animejs';
animate('.avion', {
 x: pageMax - avionMax,
duration: 4000,
loop: true,

});



