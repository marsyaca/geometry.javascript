const prompt = require ("prompt-sync")({sigint: true })

let s = 4;

let volumeKubus = s ** 3;
let luasKubus = 6 * (s ** 2);

console.log("Kubus");
console.log("Volume =", volumeKubus);
console.log("Luas Permukaan =", luasKubus);
