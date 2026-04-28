const prompt = require ("prompt-sync")({sigint: true })

let p = 10;
let l = 5;

let luasPP = p * l;
let kelPP = 2 * (p + l);

console.log("Persegi Panjang");
console.log("Luas =", luasPP);
console.log("Keliling =", kelPP);
