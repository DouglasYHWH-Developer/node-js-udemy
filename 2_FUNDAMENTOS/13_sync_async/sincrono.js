/*
Forma de execução 'sync' o código espera ser totalmente executado para prosseguir;

Forma 'async' o código continua progredindo e em um ponto futuro
obtém a resposta da execução;

 */

const fs = require('fs');
console.log('inicio');

fs.writeFileSync('arquivoSync.txt', 'oi Douglas');
console.log('Fim');