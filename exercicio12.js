// COMPARAÇÃO DE IGUALDADE DE OBJECTOS

function endereco(rua, cidade, cep) {
    this.rua = rua,
    this.cidade = cidade,
    this.cep = cep
}

const endereco1 = new endereco('Santa Iria', 'Huambo', '00-00')
const endereco2 = new endereco('Santa Iria', 'Huambo', '00-00')

function saoIguais(endereco1, endereco2) {
    //comparar se as propriedades sao iguais
    return endereco1.rua === endereco2.rua &&
           endereco1.cidade === endereco2.cidade &&
           endereco1.cep === endereco2.cep
}

console.log(saoIguais(endereco1, endereco2))

function temEnderecoMemoriaiguais(endereco1, endereco2) {
    // comparar se a referencia do objecto aponta para
    // o mesmo local da memoria.
    return endereco1 === endereco2
}

console.log(temEnderecoMemoriaiguais(endereco1, endereco2))
// aqqui aponta false porque os enderecos de memoria apontam
// para locais diferente, agora caso eu crie uma nova variavel e 
// passar para ela o valor de um dos enderecos existentes, vai e compARAMOS 
// ela retornara true pois o local da caixinha sera o mesmo.

//Resolvido
