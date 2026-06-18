/**
 * Os módulos internos são criados nas pastas do nosso projeto;
 * Precisamos exportat o módulo;
 * Podemos utilizar a intrução 'module.exports';
 * E importar onde precisamos utilizar;
 * Para importar onde precisamos utilizar instrução require;
 * Vamos criar um módulo;
 */

const meuModulo = require('./meu_modulo');

const soma = meuModulo.soma;

soma(2, 3);
soma(5, 10);