// npm install prompt-sync

const prompt = require('prompt-sync')({sigint: true})

let panjang = parseFloat(prompt('panjang: '))
let lebar = parseFloat(prompt('lebar: '))
let tinggi = parseFloat(prompt('tinggi: '))

let volume, luas, keliling

volume = panjang * lebar * tinggi
luas = 2 * (panjang * lebar) + 2 * (panjang * tinggi) + 2 * (lebar * tinggi)
keliling = 4 * (panjang + lebar + tinggi)

console.log(`Luas: ${luas} cm²`)
console.log(`Keliling: ${keliling} cm`)