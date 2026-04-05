// EXERCICIO 09 EXIBINTO *s Dentro de uMA LINHA.

// Criar uma funcao que exibe a quantidade de *
// que aquela linha possui.

// Existem varias formas de resolver este exercicio

// 1 -> Forma de resolver.

function exibirasteristicos (linhas) {
    /*
    let padrao = '';
    for (let linha = 1; linha <= linhas; linha++) {
        padrao += '*';
        console.log(padrao)
    }  */

    for (let linha = 1; linha <= linhas; linha++){
        let padrao = '';
        for (let i = 0; i < linha; i++){
            padrao += '*'
        } //loop nested ou nestado?>? porque usar dois loops para resolver exercicios?
        console.log(padrao)
    }
}

exibirasteristicos(10) // tambm na0 entendi tambm copiar e estudar este codigo.
