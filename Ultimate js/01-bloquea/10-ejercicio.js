/*10. Restas sucesivas
Descripción:
Restar un número de manera repetitiva hasta llegar a 0 o menor.
Proceso:
1. Restar el valor dado en cada ciclo.
2. Contar el número de restas necesarias.
Ejemplo:
Número = 15, Valor = 4
15 − 4 − 4 − 4 = 3
Salida:
Resultado final: 3
*/
function restas() {
    let n = parseFloat(prompt('ingrese el numero'))
    let valorarestar = parseFloat(prompt('ingreasar valor'))
    let rep = parseInt(prompt('cantaidad de veces a repetir'))
    let resultado = n
    let proceso = '' + n 
    for (let i = 1; i <= rep; i++){
        resultado -= valorarestar
        proceso += ' - '+valorarestar
        console.log('el resultado final es ', proceso,'=',resultado)
    }
}
restas()