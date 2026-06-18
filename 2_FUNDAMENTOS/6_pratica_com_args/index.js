/**
 * Podemos utilizar os argumentos recebidos para aplicar no nosso 
   programa alguma lógica;
 * Basta encapsular em variáveis e depois utilizá-los;
 * Ou seja, podemos a partir do terminal, executar também uma função de 
   um módulo interno nosso, por exemplo;
 */

//npm install minimist para trabalhar com argumentos;

//externo
const minimist = require('minimist');


//interno

const soma = require('./soma');
const args = minimist(process.argv.slice(2));

const a = parseInt(args['a']);
const b = parseInt(args['b']);

soma(a, b);
