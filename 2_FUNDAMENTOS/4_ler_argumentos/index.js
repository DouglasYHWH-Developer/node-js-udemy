/**
 * O Node permite o envio de argumentos via linha de comando;
 * Passamos eles após a instrução de execução do arquivo;
 * Os argumentos ficam em um array chamado: process.argv;
 * Onde podemos fazer um loop e resgatar os valores enviados;
 * Vamos ver na prática;
 */
 //execute node index.js nome=Douglas idade=29 no terminal
//nome

console.log(process.argv); // mostra o executavel, o arquivo que está executando e tbm o argumento

const args = process.argv.slice(2);

console.log(args);

const nome = args[0].split('=')[1];

console.log(nome);

const idade = args[1].split('=')[1];

console.log(idade);

console.log(`O nome dele é ${nome} e ele tem ${idade} anos! `)
