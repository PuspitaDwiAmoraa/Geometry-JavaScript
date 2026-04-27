//npm install prompt-sync
const prompt = require('prompt-sync')({sigint: true});

let alas = parseFloat(prompt('alas: '));
let tinggi = parseFloat(prompt('tinggi: '));
let sisiMiring = parseFloat(prompt('sisi miring: '));

let luas, keliling;

luas = alas * tinggi;
keliling = 2 * (alas + sisiMiring);

console.log('Luas Jajar Genjang =', luas);
console.log('Keliling Jajar Genjang =', keliling);
