// Achando Os Multipos de alguns numeros

// EXERCICIO 07

// criar funcao somar que retorna a somoa
// de todos os multiplos de 3 e 5.
// Exeplos os multiplos de 3 dento de 10 s]ao 3, 6. 9
// e os de 10 sao 5, 10 somando todos sera igual a 33.

// Dicas para o exercicio
// somando os ultiplos
// armazenar os multiplos de 3
// armazenar os multiplos de 5
// somar os dois.


function somar (limite) {
    let multiplosde3 = 0
    let multiplosde5 = 0
    for (i = 0; i <= limite; i++) {
        if (i % 3 === 0)
            multiplosde3 += i
        if (i % 5 === 0)
            multiplosde5 += i
    }
    console.log(multiplosde3 + multiplosde5)
}

somar(20)


// Tambm copiar o codigo e procurar entender os porques????