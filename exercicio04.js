// Verificando Velocidade, com a maquina do regulador de transito

//velocidade Maxima de ate 70km
//a cada 5km acima do limiete voce ganha 1 ponto
//math.floor
//caso pontos maior que 12 => "carteira suspensa"

function verificarvelocidade (velocidade) {
    const velocidademaxima = 70
    const kmporponto = 5
    if (velocidade <= velocidademaxima)
        console.log('ok')
    else {
        const pontos = Math.floor((velocidade - velocidademaxima)/
        kmporponto) // formula usada para calcular quantos ponts ganha-se acima da velocidade
        if (pontos >= 12)
            console.log('Carteira Suspensa')
        else
            console.log('Pontos', pontos)
    }
}

verificarvelocidade(78)

/*1 -> Criar constantes dentro das funcoes nos permite guardar
valores de maneira a altera-los sempre que quisermos e ajuda
a colocar o codigo mais limpo E A USALAS EM FORMULAS Dentro
na nossa propria funcao*/

/*2 -> o Math.Floor ]e um metodo que serve para arredondar por defeito
os valores dentro de uma variavel ou const */

/*3 -> ]e possivel criar  um if e else dentro de um if ou else */