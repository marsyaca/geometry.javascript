const prompt = require("prompt-sync")({sigint :true})

let p = 10;
let l = 5;
let t = 4;

let volumeBalok = p * l * t;
let luasBalok = 2 * (p*l + p*t + l*t);

console.log("Balok");
console.log("Volume =", volumeBalok);
console.log("Luas Permukaan =", luasBalok);
