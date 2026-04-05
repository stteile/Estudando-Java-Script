/* Estruturas cndicionais = são condições programadas que nos permitem executar 
determinado bloco de codigos caso uma condição for verdadeira ou falsa ou seja
apenas se determminadas condições forem satisfeitas

paara executar estas condições utiliza-se duas palavras chaves 
que são (if e else) onde if (Se) e else (se não) */

//const x = 30
//const y = 30

/* if (x == y) {
    console.log("x é igual a y")
}  */ 

/* aqui a string foi executada com sucesso porque x e igual a y. 
Att: sempre sempre fazer a regra da tabulacao que sao o 4espacos deixados apois 
o comando que sera executado */

/*
const x = 30
const y = 10

if (x == y) {
    console.log("x é igual a y")
} else {
    console.log("x não é igual a y")
}  */

/* Neste caso a expresão (x não é igual a y) foi executada porque inserimos
o comando (else) dentro do codigo.
onde dissemos: 

Se a condição for verdadeira execute (x é igual a y) se a condição for falsa
execute (x não é igual a y)*/

const x = 10
const y = 10
/* 
if (x < y) {
    console.log("x é menor que y")
} else if (x > y) {
    console.log("x é maior que y")
} else if (x == y) {
    console.log("x é igual a y")
} 
*/

/* Neste caso as duas expressoes posterior a primeira só serão testadas caso
a primeira seja falsa, o contrario não será necessário testar as duas seguintes
apenas pois a primeira expresão será executada
nesse caso dissemos:

se a primeira condiçao for verdadeira execute o codigo preenchido na primeira
se não ( else if e o esperado) execute a segunda, se não de novo(else if expresão esperada)
execute a terceira.
Pois somente um desses codigos será executado porque eles são interdependentes
um dos outros*/

if (x < y) {
    console.log("x é menor que y")
} else if (x > y) {
    console.log("x é maior que y")
} else {
    console.log("x é igual a y")
}  /* O que fizemos aqui foi dar uma melhorada no codigo ou seja:
removemos a expresão "else if (x == y" e mantemos apenas else{expressao esperada}
porque logicamente se x não é maisor nem menor que y é porque x é igual a y.*/

//Outro exemplo:
// Se hora estiver entre 06:00 ate 12:00 : Bom di!
// Se a hora estiver entre 12:00 ate 18:00 : Boa Tarde!
// caso contrario: Boa noite

let hora = 10;

if (hora > 6 && hora < 12) {
    console.log("Bom dia!")
}
else if (hora > 12 && hora < 18) {
    console.log("Boa Tarde!")
}
else {
    console.log("Boa noite")
}

console.log(hora)


// Outra forma de executar estruturas condicionais é com a switch & case

const cor = "vermelho"

switch (cor) {
    case "vermelho":
        console.log("a cor é vermelho")
        break
    case "verde":
        console.log("a cor é verde")
        break
    case "azul":
        console.log("a cor é azul")
        break
    default:
        console.log("a cor não é vermelho, nem verde e nem azul")
}   /* esta é a outra maneira de executarmos outra estrutura condicional feita quando só 
se tem uma const ou variavel as vezes.
onde dissemos:

switch peque a constante atribuida e faça o seguinte:
case(caso) a const ou let seja "espresão": execute este comando console.log(comando a executar)
 e caso seja a seguda faça o que a segunda mandar, caso seja a terceira faça o que
 a terceira mandar e a defalt(padão)= caso nenhuma seja a const atribuida faça isto.
 
 a expresão break(quebra) vem para impedir que as expressões em seguida sejam ativada
 caso a expresão inicial seja verdadeira.*/

 // Exemplos a ser usado na esttrutura condicional switt
 //contador de uma bomba

 const contador = 4

 switch (contador) {
    case 5:
        console.log("5")
    case 4:
        console.log("4")
    case 3:
        console.log("3")
    case 2:
        console.log("2")
    case 1:
        console.log("1")
    default:
        console.log("BOOOOOMMMMM!!")
 }

// analisando o sexo de um utilizador ou programador.

const sexo = "f"

switch (sexo) {
    case "M":
    case "m":
        console.log("Masculino")
        break
    case "F":
    case "f":
        console.log("Feminino")
        break
    default: 
        console.log("Inválido")
}

/* Avaliando de forma mais rapida e ampla teremos:
Avalie o valor de x. 
Caso seja A execute isto. break
Caso seja B execute isto. brak
Caso seja C execute isto. break
Caaso não seja A nem B e nem C execute isto.*/

// Operador ternario

let numero; 

if (cor=="vermelho") {
    numero = 10
} else {
    numero = 20
}

console.log(numero) /* fizemos uma verificação de uma const de forma trinaria
agora para que isto possa ser executado de maneira mais abrevidada fazemos
o seguinte: */

let numero2 = cor == "vermelho" ? 10 : 20
console.log(numero2) /* O que fez-se aqui nesta segunda opcao foi a mesma
coisa da primeira, mas de forma abrevida.
o que dissemos foi o seguinte:

Caso a variavel antes mencionada igual a expres]ao ? interrogamos e em seguida
colocamos as opcoes onde: a primeira caso seja verdade : e a segunda caso seja falsa
lendo:

expressao ? se for verdadeiro : se for falso. retorne a primeira se for verdadeiro
retorne a segunda se for falso*/