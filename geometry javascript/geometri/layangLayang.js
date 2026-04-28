const prompt = require ("prompt-sync")({sigint: true })

let d1L = 12;
let d2L = 6;
let a = 5;
let b = 7;

let luasLL = 0.5 * d1L * d2L;
let kelLL = 2 * (a + b);

console.log("Layang-Layang");
console.log("Luas =", luasLL);
console.log("Keliling =", kelLL);
