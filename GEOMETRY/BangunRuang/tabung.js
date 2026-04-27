// npm install prompt-sync

const prompt = require('prompt-sync')({sigint: true})

let r, t, volume, luas
const phi = 3.14
r = parseFloat(prompt('jari-jari: '))
t = parseFloat(prompt('tinggi: '))

volume = phi * r * r * t
luas = 2 * phi * r * (r + t)

console.log(`volume : ${volume} cm³`)
console.log(`luas : ${luas} cm²`)