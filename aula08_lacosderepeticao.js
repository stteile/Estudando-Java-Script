/*  Estruturas de repeticao = sao ferramentas em programacao que permitem que
que determina bloco de codigo seja repetido varias vezes, ou seja n\ao precisamos repetir
o um codigo diversas vezes caso queiramos escrever o mesmo codigo varias vezes.
ouseja:
um laco de repeticao serve para repetir a mesma a accao diversas vezes*/


// Estrutura de repeticao while -- "EQUANTO isso for verdade"
/* 
Estrutura:
while (condicao) {
    // codigo que repete
}

Lemos assim: Enquanto for verdade , repete.
Exemplo:  */

let contador = 0
while (contador <3) {
    console.log("miauuu")
    contador++
}

// Entendendo o codigo, linha por linha
/* 
1. Contador = 1 -> comecamos no 1
2. contador  <= 5 -> pergunta:
    . 1  e menor ou igual a 5? se sim repete.
3. Mostra "ola"
4. contador++ -> aumenta 1(2, depois 3, 4, 5)
5. Quando chegar a 6 -> X condicao falsa -> PARA

Att: Sem o contador++. o loop nunca termina
(isso e um erro comum)
*/

// Estrutura de repeticao (for) Quando ja sabemos quantas vezes repetir
/* 

O for e quase o mesmo que while so que mais organizado e o for 
junta tudo numa linha so

Estrutura: 
for (inicio; condicao; passo) {
    // codigo que repete
}

Exemplo:
*/

for (let contador = 1; contador <=5; contador++) {
    console.log("oi")
}

/* Lemos assim:

1. contador = 1 -> comeca em 1
2. contador <= 5 -> enquanto for verdade
3. contador++ -> aumenta 1 a cada volta


ATT: Sempre pensar em 3 coisas: Onde comeca, quando para e como muda
*/

// Estrutura de repeticao de forma logica com ${}

for (let i = 0; i < 10; i++) {
    console.log(`Núnero da
         repetição for: ${i}`) // acrescendo $ a logica ]e expresaa
}

// logicamente a repeticao foi feita 10vezes porque comecamos do zero(0)

// ESTRUTURA DE REPETICAO FOR COM ARRAY(LISTA)
/*  Aestrutura de repeticao (for) com vetores ou mesmo vetores de objectos é uma esturura
que vai nos permitir executar o codigo pelo número de indexs que tem dentro do array(lista)
 */

//Exemplo de uma estrutura de repeticao com vetor de objecto

const tarefas = [
    {
      id: 1,
      texto: "Tirar o lixo",
      completo: false,
    },
    {
      id: 2,
      texto: "Jantar com a esposa",
      completo: false,
    },
    {
      id: 3,
      texto: "Dormir Na xuxa",
       completo: true,
    }
] // aqui cada chaves seguida da virgula representa uma index dentro da array


for (let i = 0; i < tarefas.length; i++) {
    console.log(`tarefa ${i + 1}: ${tarefas[i].texto}`)
} /* este codigo lemos assim:  Para determinado contador com valor 
inicial 0, enquanto a condicao for verdade execute este bloco de codigo
atualize o vaor  do contador (i++), teste a condicao novamente e continue*/

/*  Explicando o codigo por linha:

0. i -> representa o contador

1. for -> e o metodo da repeticao

2. let i = 0 -> e a inicializacao do codigo, onde o codigo comeca em qual index.

3. i < tarefas.length ->  a propriedade length nos retorna quantos elementos o vetor
possui. Praticamente na condi;\ao estamos dizendo que contador(i) < que todos os elementos dentro
da array, ou seja o codigo sera true ate que dos os elementos da array sejam terminados.
Obs: Retorna quantos elementos o vetor possui

4. i++ -> e a atualizacao do nosso contador ou seja, inicializa, assume a condicao
ee a cada volta aumenta 1 via.

5. console.log(`tarefas ${i}: ${tarefas[i].texto}`)  -> Neste caso abrimos uma tamplete de string que
e feito atravez do sinal acento grave ( ` ` ) a tamplete de string e um meodo que permite unir string, numero, e valores
boleanos ate mesmo metodosdentro da mesma linha desde que estejam dentro dos acentos graves.
e o sinal ($) serve para indicar qual elemento ou propriedade acessar.
Neste caso estamos dizendo:
console.log(` tarefas  $ acesse os os elementos de cada elemento dentro da array pela orden
dada em cina e represente cada index numericamentee{i}: $ acesse os elementos tendo em conta o codigo
 a seguir{tarefas[i]cadaelemento.texto o elemento a pegar detro dos objectos}`)

Att: isto é uma formula que devera ser usada caso queiramos executar uma repetiçao de forma logica
e isto vale em todas as linguagens de programaçao.

no codigo executado &{i + 1} acrescemos 1 unidade na idex de maira a fazer inteder ao computador que 
queremos que a nossa primeira index seja chamada 1 porque o usuario so entende de 1 a 9 nao de 0 a 9
*/

// etrutura de repeticao com vetores de objecto de forma abreviada

for (let x of tarefas) {
    console.log(x.texto)
}   /* neste caso Abreviamos a estritura de repeticao, a palavra x e um nome arbritrario
que e utilizado para percorrer a nossa array ela pode ser qualquer uma
(casa, baba, halahaa qualquer) ao tanto que no console seja mencionada a mesma
palavra arbrittraria em seguida o elemento que pretendemos declarar 

Outro exemplo
*/

for (let babalux of tarefas) {
    console.log(babalux.id)
} /* Este codigos lemos asim: Para determinado elemento de determinado
vetor execute este codigo ou seja para determinada tarefa do vetor tarefa
execute este bloco de codigo*/

