/** Colocando CSS
 * Para inserir css nas páginas e arquivos estáticos 
   vamos precisar de um middleware;
 * Que é o 'express.static';
 * Precisamos colocar um diretório base, 
   que normalmente é o public;
 * E criar os estáticos a partir desta pasta;
   no HTML podemos acessar o caminho relativo 
   após a pasta definida e pronto,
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

app.listen(port, ()=>{
  const date = new Date()
  console.log(`Servidor iniciado em ${date} porta ${port}`)
})

