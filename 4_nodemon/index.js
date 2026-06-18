/**Problema de atualização;
 * Precisamo toda vez reiniciar o servidor para receber as atulizações,
   isso é muito custo;
 * Vamos então instalar o módulo Nodemon;
 * Que a cada vez que o arquivo é salvo reinicia o projeto, facilitando 
   nossa vida;
 * Vamos salvar como dependência de desenvolvimento (--save dev)
 * npm install nodemon
 */

const express = require('express')
const app = express()
const port = 3000 // vriável de ambiente

const path = require('path')
const basePath = path.join(__dirname,'templates')


app.get('/', (req, res)=>{
  res.sendFile(`${basePath}/index.html`)
})

app.listen(port, ()=>{
  const date = new Date()
  console.log(`Servidor iniciado em ${date} porta ${port}`)
})
