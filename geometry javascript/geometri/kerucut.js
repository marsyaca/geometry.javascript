const prompt = require ("prompt-sync")({sigint: true })

let rK = 7;
let tK = 24;
let sK = Math.sqrt(rK*rK + tK*tK);
let piK = 3.14;

let volumeKerucut = (1/3) * piK * rK * rK * tK;
let luasKerucut = piK * rK * (rK + sK);

console.log("Kerucut");
console.log("Volume =", volumeKerucut);
console.log("Luas Permukaan =", luasKerucut);
