const prompt = require ("prompt-sync")({sigint: true })

let d1 = 10;
let d2 = 8;
let s = 6;

let luasBK = 0.5 * d1 * d2;
let kelBK = 4 * s;

console.log("Belah Ketupat");
console.log("Luas =", luasBK);
console.log("Keliling =", kelBK);
