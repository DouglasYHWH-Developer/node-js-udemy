/*
Temos duas formas principais para gerar ou evidenciar erros em Node.js

throw: uma forma de encerrar um programa, gerando um novo erro;
try catch: uma forma de evidenciar algo que deu errado em um bloco de código e exibir a mensagem de erro;

*/

const x = '10';

//checar se x é um número;

if(!Number.isInteger(x)){
    throw new Error('O valor de x não é um número inteiro');

}

console.log('Continuando o código')
