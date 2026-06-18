/**Middleware
 * Middleware são códigos que podem ser executados no meio/entre
   (middle) de alguma ação e outra; middle=meio
 * Por exemplo: verifcar se o usuário está logado, podemos ter um para 
   esta verificação;
 * O método que nos dá acesso a utilizar middleware é o 'use' no Express;

 'use()' Um middleware no Express é a maneira de fazer alguma coisa antes da 
  requisição ser processada. Coisas como verificar se o usuário está autenticado,
  logar algum dado para análise ou qualquer coisa que precise ser feita antes de 
  devolver uma resposta para a requisição.

   */

const express = require('express')
const app = express()
const port = 3000 // vriável de ambiente

const path = require('path')
const basePath = path.join(__dirname,'templates')

const checkAuth =  function ( req, res, next){
  req.authStatus = true

  if(req.authStatus){
    console.log('Está logado, pode continuar')
    next() //perceba que sem o next() a página irá carregar infinitamente, então o next faz ir para próxima etapa caso a condição seja atendida
  } else{
    console.log("não está logado, faça o login para continuar")
    next()
  }
}

app.use(checkAuth)

app.get('/', (req, res)=>{
  res.sendFile(`${basePath}/index.html`)
})

app.listen(port, ()=>{
  const date = new Date()
  console.log(`Servidor iniciado em ${date} porta ${port}`)
})
