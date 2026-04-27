//npm install prompt-sync
const prompt = require('prompt-sync')({sigint: true});

let d1 = parseFloat(prompt('Diagonal 1: '));
let d2 = parseFloat(prompt('Diagonal 2: '));

let luas = 0.5 * d1 * d2;
let sisi = Math.sqrt(Math.pow(d1 / 2, 2) + Math.pow(d2 / 2, 2));

let keliling = 4 * sisi;

console.log('Luas Belah Ketupat =', luas);
console.log('Keliling Belah Ketupat =', keliling);