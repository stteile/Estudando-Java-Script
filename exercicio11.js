// Exercicio Objceto endereco

/* Criar um objecto endereco que contem as seguintes infor-
macoes:
Rua
Cidade
CEP
e por fim uma funcao exibirEndereco(endereco) com endereco
como paramentro que permite ver as informacoes das probiedade do objecto.

Att: Para isto devemos usar o metodo (for in)*/

let endereco = {
    rua: 'Santa Iria',
    cidade: 'Huambo',
    CEP: '00-00'
}

function exibirEndereco(endereco) {
    for (let chave in endereco)
        console.log(chave,endereco[chave])
} // O Loop for in, permite iterar sobre as probri de um objecto


exibirEndereco(endereco)

//OBS: Procurar entender o porque do chave ai no for in???????????