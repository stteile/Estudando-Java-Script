//Criar um metodo para ler propriedades de um objecto
//e exibir somenete as propriedades do tipo sting que estao
//dentro desse objecto

const filme = {
    titulo : 'Vingadores',
    ano : 2018,
    director : 'Robin',
    personagem : 'Thor'
}


function exibirpropriedade (obj) {
    for (prop in obj)
        if ( typeof obj[prop] === 'string')
            console.log(prop, obj[prop])
}

exibirpropriedade(filme)


//copiar o codigo e depois estudar sobre os porques
// tambm pesquisar sobre como fazer interacao com obejctos.


