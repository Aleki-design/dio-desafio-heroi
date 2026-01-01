console.log("Objetivo: Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo.");

let nomeHeroi = "Alex";
let numeroXP = 100;
let nivel = "";

console.log();
console.log("Desafio Classificador de nível de Herói");
console.log();

if (numeroXP <= 1000) {
    nivel = "Ferro";
    console.log("O seu nível é: " + nivel);
    console.log();
} else if (numeroXP <= 2000) {
    nivel = "Bronze";
    console.log("O seu nível é: " + nivel);
    console.log();
} else if (numeroXP <= 5000) {
    nivel = "Prata";
    console.log("O seu nível é: " + nivel);
    console.log();
} else if (numeroXP <= 7000) {
    nivel = "Ouro";
    console.log("O seu nível é: " + nivel);
    console.log();
} else if (numeroXP <= 8000) {
    nivel = "Platina";
    console.log("O seu nível é: " + nivel);
    console.log();
} else if (numeroXP <= 9000) {
    nivel = "Ascendente";
    console.log("O seu nível é: " + nivel);
    console.log();
} else if (numeroXP <= 10000) {
    nivel = "Imortal";
    console.log("O seu nível é: " + nivel);
    console.log();
} else {
    nivel = "Radiante";
    console.log("O seu nível é: " + nivel);
    console.log();
}

console.log(`O Herói de nome ${nomeHeroi} está no nível de ${nivel}`);