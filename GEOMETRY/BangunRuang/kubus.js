// npm install prompt-sync

const prompt = require('prompt-sync')({sigint: true})
let sisi, volume, luas

sisi = parseFloat(prompt('sisi: '))
volume = sisi ** 3
luas = 6 * sisi ** 2

console.log(`volume         : ${volume} cm³`)
console.log(`luas permukaan : ${ luas } cm²`)