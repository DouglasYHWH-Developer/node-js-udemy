/** npm install init e depois npm install inquirer;
 * Há um módulo externo chamado inquirer;
 * Que é muito mais completo para resgatar e lidar com o input do usuário;
 * Além disso, é baseado em Promises, o que torna sua utilização mais simples;
 */

const inquirer = require('inquirer');

inquirer
    .prompt([
        {
        name: 'p1', 
        message:'Qual a primeira nota? ',
        },
        {
        name:'p2',
        message: 'Qual a segunda nota? ', 
        },
    ])
    .then((answers) => {
        console.log(answers)
        const media = ((parseInt(answers.p1) + parseInt(answers.p2)) / 2)
    
        console.log(`A média é: ${media}`)
    })
    .catch((err) => console.log(err))

// catch serve pra tratar erro
// O then() é utilizado para tratar uma promise que é resolvida. 
//O fetch retorna uma promise e quando este é resolvida precisa ser tratada pelo 
//.then através da função callback.