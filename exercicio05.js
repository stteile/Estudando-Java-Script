// Exibir um valor e dizer se ele ]e para ou impar

//Receber uma quantidade de valores para avaliar
// Funcao exibe se cada valor ]e par ou impar

function exibirtipo(limite){
    for (let i = 0; i <= limite; i+=2) {
        if (i % 2 === 0)
            console.log(i, 'PAR')
        else
            console.log(i, 'IMPAR')
    }
}

exibirtipo(8)

/*1 -> Tambm podemos usar os loops de repeti;cao dentro
das nossas funcoes, ai usamos o loop de repeticao for
que onde for(a variavel i = 0 ]e o incicio da variavel, i <= limite vai do
inicio 0 ate no valor dado pelo limite, e incrementamos em i++ para aumentar 1 valor a cada rodada.

Obs, Att: a incrementacao ]e que define se a cada volta acrecemos 1 valor, ou 2 ou 3 a cada rodada
tipo se definirmos i++ ai na variavel inicia 0 aumentaremos 1 a cada volta ate o limite tipo:
1, 2, 3, 4, 5. agora, de definirmos i+=2 ai acrecentaremos 2 valores a cada volta, tipo:
se definirmos a variavel inicial como 0, acrecentaremos 2 valores a cada volta onde teremos
0, 2, 4, 6, 8) ele passa 1 e da o proximo. */

/*2 -> Para Calcular o impar fizemos desse jeito um numero %(dividir) por 2 === 0 
isto ]e par o oposto dele ]e ImageBitmapRenderingContext, quando dividimos um 
valor por 2 e da um valor diferente de 0(zero)*/

