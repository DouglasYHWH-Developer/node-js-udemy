// faça npm init
//instale o pacote chal: npm install chalk
//1. Instale o pacote diretamente na versão 4.1.2 com npm install chalk@4.1.2

const chalk = require('chalk');

const nota = 7;

if(nota >= 7){
    console.log(chalk.green("Parabéns! Vcoê está aprovado!"));

}else{
    console.log(chalk.bgRed.bold("Puxa! Você está reprovado"))
}