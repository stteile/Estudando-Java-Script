// Exercicio 10 exibir numeros primos

//criar funcao para mostrar os numeros primos
//Obs: Numeros primos sao aqueles que so podem ser divididos por eles mesmo
// ou por um(1) o inverso sao numeros compostos.



function numeroprimo (numero) {
    for (let divisor = 2; divisor < numero; divisor++) {
        if(numero % divisor === 0) {
            return false
        }
    }
    return true
}

function exibirnumerosprimos (limite) {
    for(let numero = 2; numero <= limite; numero++){
        if (numeroprimo(numero)) console.log(numero)
    }
}

exibirnumerosprimos(15) //tambm procurar entender.