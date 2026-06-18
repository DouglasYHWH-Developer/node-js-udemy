/**
 * Podemos ler dados do usuário com o módulo readline, um Core Module;
 * Neste caso utilizamos o método 'question', que faz uma pergunta
   a ser respondida;
 * Depois podemos processar a resposta e entregar um retorno;
 */


const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
});

readline.question('Qual a sua linguagem preferida? ', (language) => {
    if(language === 'JavaScript'){
        console.log('Isso nem é linguagem')
    }else{
        console.log(`A minha linguagem preferida é: ${language}`)

    }
    readline.close()
});
