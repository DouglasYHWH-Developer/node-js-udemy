/** Criando uma página 404;
 * Para criar uma página 404, ou seja, quando o usuário
   acessa uma página que não existe;
 * Basta criar um novo middleware abaixo de todas as rotas,
   que responde com este status;
 * E enviar um arquivo de template referente a esta págona;
*/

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

//arquivos estáticos
app.use(express.static('public'))

const basePath = path.join(__dirname,'templates')

app.use('/users', users)

app.get('/', (req, res)=>{
  res.sendFile(`${basePath}/index.html`)
})

app.use(function(req, res, next){
  res.status(404).sendFile(`${basePath}/404.html`)
})

app.listen(port, ()=>{
  const date = new Date()
  console.log(`Servidor iniciado em ${date} porta ${port}`)
})

