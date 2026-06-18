//npm install inquirer

import inquirer from 'inquirer';
import chalk from 'chalk';

inquirer
    .prompt([
        {
            name: 'p1',
            message: 'Qual seu nome? '
        },
        {
            name: 'p2',
            message: 'Qual sua idade?'
        }
    ])

    .then((answers) => {  
        if(answers.p1 === '' || answers.p2 ===''){
            throw new Error('Os dados são obrigatórios!')
        }
        const resposta = `Nome: ${answers.p1} Idade: ${answers.p2} `
        console.log(chalk.bgYellow.black(resposta))
    })
    .catch((err) => console.log(err))