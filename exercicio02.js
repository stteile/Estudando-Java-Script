/*Escrever Uma função que usa 2 numéros e retorna o maior
entre eles.  */



function max (a, b) {
    if (a > b) 
        return a
    else if (b > a)
        return b
    else 
        return `${a} e ${b}  São números iguaias`
    
}

let maiorValor = max(15, 15)
//console.log(maiorValor)

//Outra forma de resolver ]e com o operador ternario
// Onde:

function maximo (numero1, numero2) {
    return numero1>numero2 ? numero1: numero2
}

let valormaior = maximo(1, 2)
console.log(valormaior)