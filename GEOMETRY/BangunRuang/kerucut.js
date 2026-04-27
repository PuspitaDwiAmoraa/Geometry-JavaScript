//npm install prompt-sync
const prompt = require('prompt-sync')({sigint: true});

let r = parseFloat(prompt('Jari-jari (r): '));
let h = parseFloat(prompt('Tinggi (h): '));

const pi = Math.PI;

let s = Math.sqrt((r * r) + (h * h));
let volume = (1 / 3) * pi * r * r * h;
let luasPermukaan = pi * r * (r + s);

console.log('Garis Pelukis (s) =', s);
console.log('Volume Kerucut =', volume);
console.log('Luas Permukaan Kerucut =', luasPermukaan);