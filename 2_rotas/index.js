/**O que são rotas?
 * Rota é um conceito super importante e presente em aplicação web;
 * Basicamente são URL's que acessamos;
 * Se criamos um rota /produto, podemos acessar através da URL
   www.nossosite.com/produtos;
 * Quando o usuário acessa podemos acessar várias lógicas, como carregar produtos do banco de dados;
   Ou seja, rotas são uma ponte entre o usuário e a lógica da aplicação;
 * Primeiros Passos:
 *  O setup inicial do Express é sipes, mas precisamos seguir alguns passos;
 * Importar o Express e invocá-lo
 * Definir um porta base para a aplicação;
 * Criar uma rota(URL que será acessada);
 * Executar o método listen na porta especificada;
*/

const express = require('express')
const app = express()
const port = 3000 // vriável de ambiente

app.get('/', (req, res)=>{
  res.send("Olá mundo")
})

app.listen(port, ()=>{
  const date = new Date()
  console.log(`Servidor iniciado em ${date} porta ${port}`)
})
