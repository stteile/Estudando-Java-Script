/*  Variaveis, constantes e tipos de dados */

/* Variaveis e cconstantes s\ao caixas criadas dentro da nossa memoria, ou servidor
 de maneira a gurdar qualquer tipo de informa;ao. 
 A diferen;a entre variaveis e constantes ]e a seguinte:
 
 Constantes= sa]o caixas criadas para armazenar daados inalteraveis
 Variaver= sa\o caixas criadas para armazenar dados possiveis de altera;\ao
 
 onde contante ]e representada por( const) e 
 variavel por (let)
 
 */

 //AS constantes e variaveis podem ser do tipo:
 const x = 10 // Number(numero)
 const y = 2.5 // Number(Numero)
 //const nome ="Bruno" //String (Sequencia de caracteres)
 const sobrenome ='Marlex' // String (Sequencia de caracteres)
 const verdadeiro = true // Boolean (Boleano)
 const falso =  false // Boolean (Boleano)
 const nulo = null // null (nulo)
 const indefinido = undefined // undeefinde (n\ao definido)
 const object = { nome: "Brava", idade: 20} /* Object (Objectos) 
 s\ao caixas que gurdam varios tipos de valores dentro*/
 const array = ["Banana", "Ma;a", "uva"] // array (lista)
 
 /*Console.log(x) = o console.log() serve para verificar o estado do
  nosso comando e para verificar se o nosso codigo esta correto em node ou em browser.*/

  console.log(x) // Neste caso verificamos o que existe dentro da caixa x
  console.log(typeof nome) // este console serve para verificar o tipo de dado
  
  
  let nome = "Pedro" // let permite a altera\ao de dados dentro da caixa
  nome = "Mario" // Onome Pedro foi alterado para Mario
  nome = "Ana" // O nome Mario foi alterado para Ana 

  console.log(nome) // comando para execusa] do codigo em node ou brwoser