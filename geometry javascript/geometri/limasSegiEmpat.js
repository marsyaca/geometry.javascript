const prompt = require("prompt-sync")({sigint :true })

panjangAlas = parseFloat(prompt('Panjang alas (cm): '))
lebarAlas = parseFloat(prompt('Lebar alas (cm): '))
tinggiLimas = parseFloat(prompt('Tinggi limas (cm): '))
tinggiSegitigas = parseFloat(prompt('Tinggi segitiga sisi tegak (cm): '))

const luasAlas = panjangAlas * lebarAlas
const luasSegitiga = 0.5 * panjangAlas * tinggiAlas;
const luasSegitigaSamping = 0.5 * lebarAlas * tinggiSegitigas
luasPermukaan = luasAlas + (2 * luasSegitiga) + (2 * luasSegitigaSamping)
volume = (1 / 3) * luasAlas * tinggiLimas

console.log(`\n==== Hasil ====`)
console.log(`Luas Permukaan : ${luasPermukaan} cm2`)
console.log(`Volume         : ${Volume} cm3`)