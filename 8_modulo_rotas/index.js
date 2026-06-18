/** Módulo de rotas
 * Podemos unir várias rotas em um módulo, isso vai deixar nosso código
 * mais organizado;
 * Normalmente uma entidade em comum, como 'users';
 * Que representam uma entidade em comum, como 'users';
 * Vamos utilizar um novo objeto chamado Router, e colocar as rotas nele;
 * Depois precisamos exportá-los e importat no arquivo principal; 
 * */

const express = require('express')
const app = express()
const port = 3000 // vriável de ambiente

const path = require('path')

const users = require('./users')

//ler o body
app.use(
  express.urlencoded({
    extended: true,
  }),
)

app.use(express.json())

const basePath = path.join(__dirname,'templates')

app.use('/users', users)

app.get('/', (req, res)=>{
  res.sendFile(`${basePath}/index.html`)
})

app.listen(port, ()=>{
  const date = new Date()
  console.log(`Servidor iniciado em ${date} porta ${port}`)
})

