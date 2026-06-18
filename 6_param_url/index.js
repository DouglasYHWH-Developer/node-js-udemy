/**Parâmetros por URL
 * Podemos resgatar os parâmetros da URL por meio do req;
 * Acessamos req.params.<nome>;
 * Onde <nome> deve ser o que está definido na URL do express;
 * Que fica desta forma: /users/:id ;
 * Neste caso estaríamos buscando o usuário no banco de dados pelo id;
 * E o parâmetro vem pela URL
 */

const express = require('express')
const app = express()
const port = 3000 // vriável de ambiente

const path = require('path')
const basePath = path.join(__dirname,'templates')

app.get('/users/:id', (req, res)=>{
  const id = req.params.id

  //leitura da tabela users, resgatar um usuário do banco
  console.log(`Estamos buscando pelo usuário ${id}`)
  res.sendFile(`${basePath}/index.html`)
})

app.get('/', (req, res)=>{
  res.sendFile(`${basePath}/users.html`)
})

app.listen(port, ()=>{
  const date = new Date()
  console.log(`Servidor iniciado em ${date} porta ${port}`)
})
