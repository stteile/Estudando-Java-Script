
/*FizzBuzz ]e um algoritmos que serve para comparar alguns valores
e dar um resultado tendo em conta os valores de entrada */

//  FizzBuzz exercicio sobre o FizzBuzz
//Divisivel por 3 => Fizz
//Divisivel por 5 => Buzz
//Divisivel por 3 ou 5 => FizzBuzz
//Nao Divisivel por 3 ou 5 => Entrada
//Nao ]e um numero => 'Nao e um numero'

function fizzBuzz (entrada) {
    if ( typeof entrada !== 'number')
        return "Não é um número"
    if (entrada % 3 === 0 && entrada % 5 === 0 )
        return 'FizzBuzz'
    if (entrada % 3 === 0)
        return 'Fizz'
    if (entrada % 5 === 0)
        return 'Buzz'
    return entrada
}

// Aqui entreda % 3 === 0 entao e divisivel estamos a dizer que:
/* se o valor de entrada a dividir por 3 for igual a 0 entao 
o numero ]e divisivel por 3 o mesmo aconteceu com  5

Quanto aos iguais pode ser 3(===) ou 2(==) o resultado ]e o mesmo*/

const resultado = fizzBuzz(5)
console.log(resultado)