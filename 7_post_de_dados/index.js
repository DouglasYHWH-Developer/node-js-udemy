/** Enviando dados por POST
 * Para enviar os dados vamos precisar criar um form e mandar os dados
   via POST para alguma URL;
 * No Express precisamos colocar alguns middlewares como o 
   express.json para ler os dados do body;
 * E também uma roda ue vai receber estes dados, utilizando o método post do Express;
 * se() Um middleware no Express é a maneira de fazer alguma coisa antes da requisição ser processada.
   */

const express = require('express')
const app = express()
const port = 3000 // vriável de ambiente

const path = require('path')

//ler o body
app.use(
  express.urlencoded({
    extended: true,
  }),
)

app.use(express.json())

const basePath = path.join(__dirname,'templates')

app.get('/users/add', (req, res)=>{
  res.sendFile(`${basePath}/usersForm.html`)
})

app.post('/users/save', (req, res) =>{
  const name = req.body.name
  const age = req.body.age

  console.log(`O nome do usuário é ${name} e a idade é ${age}`)

  res.sendFile(`${basePath}/usersForm.html`)
})

app.get('/users/:id', (req, res)=>{
  const id = req.params.id

  //leitura da tabela users, resgatar um usuário do banco
  console.log(`Estamos buscando pelo usuário ${id}`)
  res.sendFile(`${basePath}/index.html`)
})

app.get('/', (req, res)=>{
  res.sendFile(`${basePath}/index.html`)
})

app.listen(port, ()=>{
  const date = new Date()
  console.log(`Servidor iniciado em ${date} porta ${port}`)
})

