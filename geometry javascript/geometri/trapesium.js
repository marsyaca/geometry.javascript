const prompt = require("prompt-sync")({sigint: true })

let a1 = 6;
let b1 = 10;
let t1 = 4;
let c1 = 5;
let d1 = 7;

let luasT = 0.5 * (a1 + b1) * t1;
let kelT = a1 + b1 + c1 + d1;

console.log("Trapesium");
console.log("Luas =", luasT);
console.log("Keliling =", kelT);
