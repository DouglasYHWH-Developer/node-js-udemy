/**
 * O Event Loop é um recurso da arquiterura do Node;
 * O node.js executa uma linha por vez, e de cima para baixo do código
    escrito;
 * Isso ajuda a evitar problemas de concorrência, garantindo 
   a execução do código;
 * Precisamos apenas cuidar com bloqueios no fluxo, com loops infinitos;
 */


function a(){
    console.log("Executado a()");
}
function b(){
    console.log("Executado b()");
}
function c(){
    console.log("Executado c()");
    a();
    b();
}

c();