const prompt = require ("prompt-sync")({sigint: true })

let luasAlasLimas = 36;
let tinggiLimas = 9;
let luasSelubung = 60;

let volumeLimas = (1/3) * luasAlasLimas * tinggiLimas;
let luasLimas = luasAlasLimas + luasSelubung;

console.log("Limas");
console.log("Volume =", volumeLimas);
console.log("Luas Permukaan =", luasLimas);
