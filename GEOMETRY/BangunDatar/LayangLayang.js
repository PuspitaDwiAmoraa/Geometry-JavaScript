//npm install prompt-sync
const prompt = require('prompt-sync')({sigint: true});

let d1 = parseFloat(prompt('Diagonal 1: '));
let d2 = parseFloat(prompt('Diagonal 2: '));
let a = parseFloat(prompt('Sisi a (pasangan pertama): '));
let b = parseFloat(prompt('Sisi b (pasangan kedua): '));
let luas = 0.5 * d1 * d2;
let keliling = 2 * (a + b);

console.log('Luas Layang-Layang =', luas);
console.log('Keliling Layang-Layang =', keliling);