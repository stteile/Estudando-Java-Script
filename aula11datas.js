// DATAS(DATE)
const data1 = new Date() //ao executarmos esta data sem 
// informacoes ela nos da informacoes da data atual
console.log(data1)

const data2 = new Date('April 01 2026 08:16') //aqui definimos a data tendo em
// conta uma string na qual primiero colocams o mes, dia, ano e a hora.
console.log(data2)

const data3 = new Date(2026,3,1,8,23) // deixando claro que o mes comeca em index 0,
// se quisermos abril colocamos 3 assim sucessivamente'
console.log(data3)

// Metodos De data
/*Aqui existem varios metodos, como o get(pegar uma informacao da nossa data), 
 como o set(definir uma nota string do elemento data).*/

data3.setFullYear(2027)

console.log(data3)

console.log(data3.getFullYear()) /*sempre que quisermos abrir
um metodo nao esquecer os () */

console.log(data1.toDateString()) /*aqui convertemos a data em string com o metodo
toDateString*/

console.log(data2.toTimeString()) /*Aqui Podemos ver a zona local, ou tempo local
incluindo o GMT  */

console.log(data3.toISOString()) //utilizada para ver a hora local do

//Tambm ir ao devmozila e entender sobre datas