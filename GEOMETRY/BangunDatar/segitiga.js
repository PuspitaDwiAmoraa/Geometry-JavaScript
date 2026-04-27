// npm install prompt-sync

const prompt = require('prompt-sync')({sigin: true})
let alas, tinggi, sisi1, sisi2, luas, keliling
alas = parseFloat(prompt('alaS: '))
tinggi = parseFloat(prompt('tinggi: '))
sisi1 = parseFloat(prompt('sisi1: '))
sisi2 = parseFloat(prompt('sisi2 : '))

luas = 0.5 * alas * tinggi 
keliling = alas + sisi1 + sisi2

console.log(`luas     : ${luas} cm²`)
console.log(`keliling : ${keliling} cm`)