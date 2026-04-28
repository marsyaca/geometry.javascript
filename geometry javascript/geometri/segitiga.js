const prompt = require ("prompt-sync")({sigint: true })

let a = 8;
let t = 6;
let b = 7;
let c = 9;

let luasS = 0.5 * a * t;
let kelS = a + b + c;

console.log("Segitiga");
console.log("Luas =", luasS);
console.log("Keliling =", kelS);
