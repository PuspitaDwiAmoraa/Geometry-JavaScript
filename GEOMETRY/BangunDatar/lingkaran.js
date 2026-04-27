//npm install prompt-sync

const prompt = require('prompt-sync')({ sigint: true }) 
let r, luas, keliling
const phi = 3.14
r = parseFloat(prompt('jari-jari: '))
luas = phi* r * r
keliling = 2 * phi * r

console.log(`luas    : ${luas} cm²`)
console.log(`keliling : ${keliling} cm`)