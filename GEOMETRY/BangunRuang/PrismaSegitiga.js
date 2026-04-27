//npm install prompt-sync
const prompt = require('prompt-sync')({sigint: true});

let a = parseFloat(prompt('Panjang sisi a (alas segitiga): '));
let b = parseFloat(prompt('Panjang sisi b (segitiga): '));
let c = parseFloat(prompt('Panjang sisi c (segitiga): '));
let tSegitiga = parseFloat(prompt('Tinggi segitiga (untuk luas alas): '));
let tPrisma = parseFloat(prompt('Tinggi prisma: '));

let luasAlas = 0.5 * a * tSegitiga;
let volume = luasAlas * tPrisma;
let kelilingAlas = a + b + c;
let luasPermukaan = (2 * luasAlas) + (kelilingAlas * tPrisma);

console.log('Luas Alas Segitiga =', luasAlas);
console.log('Volume Prisma Segitiga =', volume);
console.log('Luas Permukaan Prisma Segitiga =', luasPermukaan);