const prompt = require ("prompt-sync")({sigint: true })

let r = 7;
let tTabung = 10;
let pi = 3.14;

let volumeTabung = pi * r * r * tTabung;
let luasTabung = 2 * pi * r * (r + tTabung);

console.log("Tabung");
console.log("Volume =", volumeTabung);
console.log("Luas Permukaan =", luasTabung);
