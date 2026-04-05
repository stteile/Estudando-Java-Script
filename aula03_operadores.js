//Operadores

/* Operadores s\ao comdandos que nos permitem realizar calculos dentro da
linguagem de programa;\ao. e existem varios tipos de operadores que s\ao os seguintes:*/

/* Operadores Aritm'eticos onnde encontraremos:
(+) = adi;ao
(-) = subtra;\ao
(*) = Multiplica;\ao
(/) = divis\ao
(%) = resto da divis\ao = ]e oo resto da divisao de um numero
(++) = incrementa;\ao
(--) = decrementa;\ao    */

/*
const x = 4
const y = 5

const soma = x + y
const subtracao = x - y
const multiplicacao = x * y 
const divisao = x / y

console.log(soma)
console.log(subtracao)
console.log(multiplicacao)
console.log(divisao) 
*/

//Atualiza;a] ou altera;ao de um valor

/* Existem varias formas de atualizar ou alterar um valor, quer seja
em uma unidade ou em varias unidades*/

// Altera;ao de uma propriedade em uma unidade

// let z = 9
//z = z + 1 incrementamos 1 unidade o inverso ]e a decrementacao
//z += 34 incrementamos 34unidades
//z++ incrementamos em uma unidade
//z *= 20 multiplicamos a nossa variavel por 20.
//z /= 2 dividimos a nossa variavel por 2
//z %= 2 achamos o resto da divisao
// console.log(z)

// OPERADORES DE COMPARAção

/* Operadores de comparacao serevem para fazermos 
comparacoes entre os valores das variaveis. 
Onde encontramos:
> maior que
< menor que 
>= maior ou igual
<= menor ou igual
== igual
!= diferenre

estes sao o operadores de comparacao dentro de um programa.
*/

// const a =1
// const b =2
// console.log(a < b)
// console.log(a > b)
// console.log(a >= b)
// console.log(a <= b)
// console.log(a == b)
// console.log(a != b)

// OPERADORES LOGICOS

/* Os operadores ou comparadore logicos servem para comparar duas expressos
e elas retornam o valor em verdadeiro ou falso. onde:
&& E > retorna verdadeiro caso as duas expressoes forem verdadeiras
|| OU > retorna verdadeiro caso uma das expressoes for verdadeira
! NAO  > Não(Inverte o valor) */

/* Tabela de resultado com operador &&(e)

&&(e)            Resultado
true && true     true
true && false    false
false && true    false
false && false   false

*/

//const a = 1
//const b = 2

//console.log(a > b && a == b)
//console.log(a < b && a != b)

/* Tabela de resultado com operador || (ou)

|| (ou)           Resultado
true  || true     true
true  || false    true
false || true     true
false || false    false

*/

//const a = 1
//const b = 2

//console.log(a < b || a > b )
//console.log(a != b || a < b)
//console.log(a > b || a == b)

/* Tabela de resulltado com o operardor ! (não) operador unario

! (não)    Resultado
!true      false
!false     true

*/

//const a = 1
//const b = 2

//console.log(!(a==b)) // retorna false por ser verdadeira
//console.log(!(a<b)) // retorna true por ser false

// OPERADOR TERNARIO

/*Operador ternarios ]e p tipo de operador que usamos paara substituir
os if, if else em alguns casos, tambm serve para organizar melhor o codigo
 a sua formula ]e feita da seginte forms:*/

 // Temos um clienete e queemos saber se ele ]e premiu ou comum?
 
 let pontos = 200
 let tipo = pontos > 100 ? 'premium' : 'comum' /* Aqui estamos a dizer o segunite: 
 Se pontos for maior que 100 o cliente ]e premium, caso contrario ]e comum */

 console.log(tipo)


 // OPERADORES NAO BOLEANOS

 /* Sao aqueles que serevm para comparar n\ao so os valores, mas tambm os tipos de dados
 onde temos o falsy e o truthy em que:
 Falsy=> representa todos os valores ( undefined, nulll, 0 , false, '' , NaN - not a number.
 Truthy => o operador truthy so precisa que haja um true dentro das varieveis em comparacao
 para que ele retorne true, o que significa que quando um operaddor n\ao resulta em falsy automaticamente ele
  se torna em truthy.
O na comparacao ou (||) ele so precisa aanalizar a primeira para que detenha o resultado*/

  console.log(false || 'rafael') /* quando o resultado ]e diferente de falsy, o resultado retorna o proprio
valor sendo assim o seu resuldao truthy */

console.log(false || 1 || 3) // ignorou a ultima e apenas resolveu a primeira

//Exemplo:

let corPersonalizada = 'Vermelho'
let corPadrao = 'Azul'
let corPerfil = corPersonalizada || corPadrao

console.log(corPerfil) // O na comparacao ou (||) ele so precisa aanalizar a primeira para que detenha o resultado