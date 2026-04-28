const prompt = require ("prompt-sync")({sigint: true })

let luasAlas = 12;
let kelAlas = 12;
let tPrisma = 10;

let volumePrisma = luasAlas * tPrisma;
let luasPrisma = 2 * luasAlas + kelAlas * tPrisma;

console.log("Prisma Segitiga");
console.log("Volume =", volumePrisma);
console.log("Luas Permukaan =", luasPrisma);
