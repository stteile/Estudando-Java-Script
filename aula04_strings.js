
/* Strings = sao tipos de dados que representam uma sequencia de caracteres.
Elas podem ser representadas por "" ou ''
sao palavras colocadas dentro de varieves ou constantes. */

const nome = "Brunivaldo" 
const sobrenome = 'Marlex'
const idade = 25

// Concatenacao tecnica de representacao extensa
const apresentacao = "Meu nome é " + nome + " " + sobrenome + " e eu tenho " + idade + " anos"
//console.log(apresentacao)


//TAMPLATE DE STRING LITERAL OU DINAMICA

/* Tamplate de string tecnica, Tambm conhecida como tamplate de string 
literal que ]e um tamplate de representacao de forma dinamica

Ela nos permite fazer varias mencoes dentro dela, commo funcoes, metodos e 
ate calculos matematicos, nos permite tambm fazer a quebra de linha e muito mais*/

//exemplo
const apresentacao2 = `Meu nome é ${nome} ${sobrenome} e eu tenho ${idade} anos`
//console.log(apresentacao2)

//outro exemplo

const nome1 = 'Rafael'
const email = 
`Olá ${nome1} ${2+5}
Obrigado por se inscrever o site
Para acompanhar as nossas atualizações.

Obrigado e volte sempre!`

console.log(email) 

//Outros metodos para com strings

const s = "Ola Mundo"
console.log(s.length) // o comando length serve para nos mostrar quantas letras tem uma string.
console.log(s.toUpperCase()) //o metodo toUppercase serve para colocar as letras maiusculas
console.log(s.toLowerCase()) //O metodo toLowercase serve para colocar as letras minusculas

console.log(s.substring(0, 5)) /* este metodo serve para selecionar uma determinada fatia da frase
e para selecionar primeiro verificamos a posicao da letra dentro da variavel, lembrando que as variaves comecam 
do 0 por diante. att ao selecionarmos as letras a ultia posicao sera representada pela penultima o que significa que
caso eu queira selecionar uma palavra que comeca na posicao 0 e termina na 4 no comando devo finalinas do 0, ate a posicao 5 pois
a posicao 5 nao sera apresentada.
*/

console.log(s.split("u")) /* o mertodo split serve para dividir uma string, a letra selecionada
dentro da string servira como o divisor da string e ele fica entre"" .
caso n\ao se expecifique um divisor o divisor normal sera o espaco e cada letra dentro da 
string vira separada de um espaco.*/

//Ir no devmozila, e estudar acreca das strings e todods os  metodos
// possiveis de usar numa string.

