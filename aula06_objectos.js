/* Objectos- são tipos de variaveis ou constantes que permitem o armazenamento 
de varios tipos de dados e propriedades desde letras, numeros, strings, arrays e até mesmo objectos
dentro deles. */

/* Para declarar um objecto devemos criar a let ou const e os dados
devem ser colocados entre chaves{} */

const pessoa = {
    nome: "Kemet",
    sobrenome: "Sankofa",
    passatempos: ["musica", "filmes", "esportes"],
    idade: 18,
    endereco: {
        rua: "Rua do Campo",
        cidade: "Santa Iria",
        estado: "Huambo"
    }
}

//Acesando uma propriedade.
console.log(pessoa.nome)

// Acessando uma propriedade de um elemento vetor(array)
console.log(pessoa.passatempos[0])

// Acessar uma propriedade de uma propriedade
console.log(pessoa.endereco.cidade)

// Adicionando um elemento dentro dos objectos.
pessoa.email = "sankofa@gmail.com"

// Adicionando uma propriedade dentro de um objecto
pessoa.amigos = {
    nkunko: "malandro",
    nzambi: "sortudo",
    mpetulo: "timido"
}

console.log(pessoa)

// Criando um vetor de objects

const tarefas = [
    {
        id: 1,
        texto: "Tirar O Lixo",
        completo: false
    },
        {
        id: 2,
        texto: "Varrer o chao",
        completo: true
    },

    {
        id: 3,
        texto: "Lavar o carro",
        completo: false
    }
]

// Acessando uma das propriedades
console.log(tarefas[0])

//Acessando um elemento dentro de uma propriedade
console.log(tarefas[1].texto) //Aqui usamos os colchetes para identificar o index do elemento.

// Formatando um objecto em programacao para o formato string
/*  Formatando o Objeto em formato string permite a leitura da varialev ou const
entre sistemas a este metodos chamamos de metodo de formataao em (JSON) que vem 
com a funcao (stringify) */

console.log(JSON.stringify(tarefas))
console.log(JSON.stringify(pessoa))

//Deletando uma propriedade dentro de um objecto
/*Para deletar um objecto dentro de um objecto, usamos a
palavra delete em seguida o objeto.apropriedadeaserdeletada*/

//exemplo:

const mouse = {
    cor : 'red',
    marca: 'dazz'
}
mouse.velocidade = 5000;// Adicionando uma propriedade
mouse.trocarDPI = function trocarDPI() {
    console.log('mudando DPI ')
} // Adicionando uma funcao dentro do objecto.

delete mouse.velocidade //Deletando a propriedade adicionada
delete mouse.trocarDPI // Deletando a funcao
console.log(mouse);


//Clonando um objecto
//Para clonar um objecto existe 2 formas apartit dos assign 
// e apartir de um spread(...).

const celular = {
    marcaCeluar : 'ASUS',
    tamanhoTela: {
        vertical: 155,
        horizontal: 75
    },
    ligar: function() {
        console.log("Fazendo Ligacao...")
    }
}
//console.log(celular)

const novoObjecto = Object.assign({
    bateria: 5000
}, celular) //Aqui atraves dos colchetes{} adicionamos outra propr-
// edade .

console.log(novoObjecto)

//OUtra forma de clonar usando o spread ou (...)

const objecto2 = {...celular}
console.log(objecto2)

