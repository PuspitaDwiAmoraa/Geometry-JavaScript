//npm install prompt-sync
const prompt = require('prompt-sync')({sigint: true});

let panjang = parseFloat(prompt('panjang: '));
let lebar = parseFloat(prompt('lebar: '));

let luas, keliling;

luas = panjang * lebar;
keliling = 2 * (panjang + lebar);

console.log('Luas Persegi Panjang =', luas);
console.log('Keliling Persegi Panjang =', keliling);
