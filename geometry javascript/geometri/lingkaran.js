const prompt= require ("prompt-sync")({sigint: true })

let r = 7;
let pi = 3.14;

let luasL = pi * r * r;
let kelL = 2 * pi * r;

console.log("Lingkaran");
console.log("Luas =", luasL);
console.log("Keliling =", kelL);
