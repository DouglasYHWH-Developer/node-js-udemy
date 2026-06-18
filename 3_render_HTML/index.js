/**Renderizando HTML 
 * Para enviar HTML como respota utilizamos o método sendFile;
 * Isso faz com que o seja renderizado no navegador;
 * Precisamos acessar o arquivo por meio do diretório base, isso requer o módulo 'path'
  O método join() junta todos os elementos de um array (ou um array-like object) 
  em uma string e retorna esta string.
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
