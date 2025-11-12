/*9. Sumas sucesivas
Descripción:
Realizar sumas sucesivas de un número.
Proceso:
1. Repetir una suma tantas veces como indique el usuario.
2. Acumular el resultado.
Ejemplo:
Número = 3, Veces = 4
3 + 3 + 3 + 3 = 12
Salida:
Resultado = 12
*/
function sumas () {
    let n = parseInt(prompt('ingrese el numero'))
    let repeticiones = parseFloat(prompt('ingrese la cantidad de veces a repetir '))
    let suma = 0
    let proceso = ''
    for(let i =1 ; i <= repeticiones ; i ++){
        suma += n
        proceso += n
        if ( i < repeticiones){
            proceso += '+'
        }
    console.log(proceso,'=',suma)
}
}
sumas()

