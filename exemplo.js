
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

const novoObjecto = Object.assign({
    bateria: 5000
}, celular);
console.log(novoObjecto);
