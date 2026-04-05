// EXERCICIO 08 NOTA ESCOLAR

// Obter a media apartir de um array
// As notas classificam-se em:
// 0-59: F
// 60-69: D
// 70-79: C
// 80-89: B
// 90-100: A

const array = [70, 70, 80]
//75

// 1 Forma de resolver

/*
function mediaaluno (notas) {
    let soma = 0;
    for (let nota of notas) {
        soma += nota
    }
    const media = soma/(notas.length);

    if (media < 59) return 'F'
    if (media < 69) return 'D'
    if (media < 79) return 'C'
    if (media < 89) return 'B'
    return 'A'

    
}

console.log(mediaaluno(array)) *///porque que o console.log e cade o notas?

// 2 Forma de resolver aplicando a lei de responsividade

function calcularmedia (array) {
    let soma = 0;
    for (let valor of array) {
        soma += valor
    } // aqui o valor pode ser qualquer nome, ]e apenas uma caixa que guardA um valor dentro do array
    return soma/(array.length);// length representa o tamanho total d eum array
}

function mediaaluno (notas) {
    const media = calcularmedia(notas)
    
    if (media < 59) return 'F'
    if (media < 69) return 'D'
    if (media < 79) return 'C'
    if (media < 89) return 'B'
    return 'A'  
}

console.log(mediaaluno(array))

//Procurar entender este exercicio de forma a nao restar nenhuma duvida??