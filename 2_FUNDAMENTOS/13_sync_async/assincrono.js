const fs = require('fs');
console.log('inicio');

fs.writeFile('arquivoAssync.txt','oi', function(err){
    setTimeout(function(){
        console.log('Arquivo criado!')
    }, 7000)
})

console.log('Fim')