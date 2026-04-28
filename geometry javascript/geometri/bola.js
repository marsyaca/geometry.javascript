const prompt = require ("prompt-sync")({sigint: true })

let rB = 7;
let piB = 3.14;

let volumeBola = (4/3) * piB * rB**3;
let luasBola = 4 * piB * rB**2;

console.log("Bola");
console.log("Volume =", volumeBola);
console.log("Luas Permukaan =", luasBola);
