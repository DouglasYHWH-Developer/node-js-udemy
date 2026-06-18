// O Event Emitter se comporta como os eventos do navegador/
// Podemos ativar um código em alguns pontos da aplicação, como o início;
// É um core module chamado events;
// Precisamos instaciar a classe EventEmitter que vem deste módulo;
// E então utilizar os métodos para atingir nosso objetivo;

const EventEmitter = require('events');
const eventEmitter =  new EventEmitter();

eventEmitter.on('start', () =>{
    console.log("Durante")
});

console.log("Antes");
eventEmitter.emit('start');
console.log('Depois');