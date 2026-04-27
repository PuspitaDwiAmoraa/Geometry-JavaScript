// npm install prompt-sync

const prompt = require('prompt-sync')({ sigint: true });

let r, volume, luas;
const phi = 3.14;

r = parseFloat(prompt('jari-jari: '));

volume = (4 / 3) * phi * Math.pow(r, 3);
luas = 4 * phi * Math.pow(r, 2);

console.log(`volume : ${volume} cm³`);
console.log(`luas   : ${luas} cm²`);
