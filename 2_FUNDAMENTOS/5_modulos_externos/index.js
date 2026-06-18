/**
 * Os módulos externos podem ser instalados via npm;
 * Para isso precisamos incializar o npm no projeto, com: npm init;
 * A partir  daí is módulos ficam mapeados e podemos instalar módulos;
 * Que são salvos na pasta node_modules;
 * Podemos instalar módulos com npm install <nome>;
 * Vamos ver naprática; 
 * */

//npm install minimist para trabalhar com argumentos;

const minimist = require('minimist');

const args = minimist(process.argv.slice(2));

console.log(args);

const nome = args["nome"];
const profissao = args["profissao"];

console.log(nome, profissao);
console.log(`O nome dele é ${nome} e a profissao dele é ${profissao}`);