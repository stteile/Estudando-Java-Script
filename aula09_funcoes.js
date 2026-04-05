/*função (funcion) = é um bloco de codigo que faz uma tarefa codigo este
que escrevmos uma vez e podemos utilizar varias vezes. 
A funcion é importante pois nos permite organizar o codigo, evitar a repetição
e da a facilidade de manter o codigo.
*/

//Função mais simples possível

//Exemplo:
function dizerOi(nome= "fulano" ) {
  console.log("Oi, " + nome);
}

/* explicando o codigo:

•	function → palavra mágica que cria função
•	dizerOi → nome da função
•	{} → corpo da função (o que ela faz)

Att:
Criar a função NÃO executa ela
Para executar: */

dizerOi();

/* Isso chama a função
Agora o código dentro dela roda
*/

/* Função com parâmetro (entrada de dados)
Parâmetro = informação que passamos a função
Obs o nome do paramentro é indiferente, o importante é ter um 
nome ou uma palavra dentro do parametro desde que seja a mesma
que a do bloco do codigo, ela funvionara normalmente.

O paramento é uma caixa vazia, constante ou variavel que quando 
chamamos a função colocamos algo dentro 

Exemplo: */
function cumprimentar(nome) {
  console.log("Olá, " + nome);
}

// Chamando a função:
cumprimentar("João");
cumprimentar("Maria");
cumprimentar("Baubali");

/* função com mais de um parâmetro: diferente da funão com um parametro
esta fun+ão permite receber mais de um parametro(caixas vazia) separados
pela virgula(,).

a mesma pode ser uada para realizar calculos e muito mais.

exemplo: */

function somar(a, b, c) {
    console.log(a + b)
}

somar(2, 3) //5
somar(10, 5) //15

function somaemultiplicacao(a, b, c) {
    console.log(a + (b * c) )
}

somaemultiplicacao(10, 2, 3) //16

function dizerOinomecompleto (nome, sobrenome) {
    console.log("Oi, " + nome + sobrenome)
}

dizerOinomecompleto("Ana ", "Chitembo")
dizerOinomecompleto("Bonefacio ", "C. Stteile")

/* Aqui: 
a recebe 2
b recebe 3 e assim com o outro exemplo tambm*/


/* Função que RETORNA valor (muito importante)
Até agora só mostramos no console. 
Agora vamos devolver um valor. */

function somar(a, b) {
  return a + b;
}

// Usando o retorno:
let resultado = somar(4, 6);
console.log(resultado); // 10

/* return:
•	Envia o valor pra fora da função
•	Encerra a função

Att: a função normal, calcula o resultado dentro da função e encerra tudo
dentro da mesma função, já a função com return envia o valor(resultado) da
função para fora da funão. O console.log é usado fora da função
ou seja a funcao return, retorna o valor para quem o chama, ja a normal
retorna o valor para quem o faz.

outros exemplos com o return*/

function criarnomecompleto (nome, sobrenome, sexo) {
  sexo = sexo.toUpperCase()
  if (sexo=="M") {
    return `Sr. ${nome} ${sobrenome}`
  } else if (sexo=="F") {
    return `Sra. ${nome} ${sobrenome}`
  } else {
    return `${nome} ${sobrenome}`
  }
} /* O templete de string(` ${}`) é usado quando se quer juntar uma string com
const e variavel no mesmo bloco de codigo */

const nomecompleto = criarnomecompleto("Pedro", "Silva", "M")
const nomecompleto2 = criarnomecompleto("Belma", "Wendy", "f")

dizerOi(nomecompleto)
dizerOi(nomecompleto2)

// Outro exemplo com return
// Calculando se um funcionario esta endividado

function estaendividado (receita, gastos) {
  if (receita > gastos) {
    return `Esta no AZUL`
  } else {
    return `Esta no VERMELHO`
  }
}

const maria = estaendividado(1000, 1500)
const carlos = estaendividado(1000, 700)

console.log(maria)
console.log(carlos)

/* Funções seta  é a maneira mais moderna de escrever funções
e ela é escrita da seguinte forma: */

const dizerola = () => console.log("ola!")
dizerola()

// Outro exemplo com a funcao seta

const dizeroitudobem = () => {
  console.log("oi")
  console.log("tudo bem?")
}

dizeroitudobem()

// Funcao seta com mais de um paramentro

const dividir = (x, y) => {
  return x / y
}

const resultado2 = dividir (30, 15)
console.log(resultado2)

// Fatory function(Funcoes de fabrica)

/* Funcoes de fabrica -. sao funcoes que nos permitem a 
reutilizacao de um objecto,  de maneira a evitar uma
repeticao extensa de codigos*/

//exemplo:

function criarCelular (marcaCelular, tamanhoTela, capacidadeBateria) {
  return {
    marcaCelular,
    tamanhoTela,
    capacidadeBateria,
    ligar(){
      console.log("Fazendo Ligação")
     }
  }
}

const celular1 = criarCelular('ZTE', 5.5, 5000);
console.log(celular1)

//outro exemplo:

function criarCarro (marcaCarro, velocidadeCarro, corCarro) {
  return {
    marcaCarro,
    velocidadeCarro,
    corCarro,
    comprar(){
      console.log("Fazendo Compra")
    }
  }
}

const carro1 = criarCarro('Lexus', '500km/h', 'Preto')
console.log(carro1)

//Constructor functions(Funcao de consltor)
/* Funcoes de consultor -> sao funcoes que vao nos permitir cria um
novo objecto atravez da palavra/metodo (new), diferente das
funcoes de fabrica que criamos o novo objecto dentro da mesma funcao.
onde na fatory function retornamos um objecto novo e no constructor 
functions criamos um object novo*/

//exemplo: 

function Celular(marcaCelular, tamanhoTela, capacidadeBateria) {
  this.marcaCelular = marcaCelular
  this.tamanhoTela = tamanhoTela
  this.capacidadeBateria = capacidadeBateria
  this.ligar = function ligar() {
    console.log("Fazendo Ligação...")
  } 
} 

const celular = new Celular('Samsung', 7.2, 6000)
console.log(celular)