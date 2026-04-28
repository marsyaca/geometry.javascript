const prompt = require ("prompt-sync")({sigint: true })

let alas = 10;
let tinggi = 5;
let sisi = 6;

let luasJG = alas * tinggi;
let kelJG = 2 * (alas + sisi);

console.log("Jajar Genjang");
console.log("Luas =", luasJG);
console.log("Keliling =", kelJG);
