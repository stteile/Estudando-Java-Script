/* Vetores(Arrays) \e um conjunto de elementos lado a lado dentro de uma caixa, ou seja 
\e uma caixa formada por uma lista onde cada elemento \e representado por uma index-que ]e a posicao de
cada elemento, onde o primeiro elemento ]e identificado por (0), O segundo elemento
]e identificado por (1), e assim por diante.
Obs: Os vetores podem ter varios elementos.
*/

/* Os vetores podem armazenar varios tipos de dados como strins, numeros, e valores boleanos
onde cada elemnto ]e separado por uma virgula.
exemplo:
Vetores(arrays)
["A", 10, "oi", 1.5, true]  */


const vetor = ["A", 10, "oi", 1.5, true]
// console.log(vetor)

const numeros = [1, 2, 3, 4, 5]
const frutas = ["maçãs", "laranjas", "peras", "uvas"]

// console.log(numeros, frutas)

/*Obtendo um valor dentro de um vetor. ]E selecionar um elemento dentro do vetor
tendo em conta a sua posicao no index imprimindo o elemento seguido de [] */
console.log(frutas[0])
console.log(frutas[2])

/* Adicionando um elemento dentro de um vetor*/
frutas[4] = "melancia"
console.log(frutas)

/* Alter o valor de um elemento*/
frutas[1] = "limão"
console.log(frutas)

/* Adicionar um elemnto no finnal do vetor. adicionamos um elemnto
 atravez de um metodo chamado push(empurrar) */
frutas.push("morangos")
console.log(frutas)

/* Adicionar um elemento no inicio do vetor, podemos adicionar um elemento no inicio
do vetor atravez do unshift*/
frutas.unshift("mangas")
console.log(frutas)

/* Remover o ultimo elemento de um vetor, podemos remover o ultimo elemento de um
vetor utilizanddo o metodo pop.

Att: O mesmo metodo que remove o elemnto dentro do  vetor, tambm pode retornar o 
elemento dentro do vetor */

const fruta_removida = frutas.pop() // retornou o valor
//frutas.pop()  removeu
console.log(frutas)
console.log(fruta_removida)

/* Remover o primeiro elemento do vetor, podemos faze-lo 
atravez do metodo shift. 

Att: O mesmo metodo tambm retorna o valor removido*/

// frutas.shift()
const fruta_removida2 = frutas.shift()
console.log(frutas)
console.log(fruta_removida2)

/*identificar qual a posicao do elemento ou qual o index do elemento, podemos faze-lo atravez do metodo
ou comando indexof */
console.log(frutas.indexOf("limão"))


/* Verificando se uma constante ou variavel ]e m vetor, podemmos verificar se uma const ou variavel(let)
]e um vetor(array) atravez do metodo isarray.

Att: Caso a const ou let for um vetor ele retorna true, caso n\ao ele retorna false
*/
console.log(Array.isArray(frutas))
console.log(Array.isArray("oi"))