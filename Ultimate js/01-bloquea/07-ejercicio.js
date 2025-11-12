/*7. Contar dígitos de un número
Descripción:
Determinar cuántos dígitos tiene un número entero.
Proceso:
1. Mientras n > 0, dividir entre 10 y aumentar un contador.
Ejemplo:
n = 9876
Iteraciones: 9876 → 987 → 98 → 9 → 0
→ Cantidad de dígitos: 4
Salida:
Cantidad de dígitos: 4
*/
function contarDigiyos(){
    let n = parseInt(prompt('ingresar el numero'))
    let numero = n
    let contador = 0
    for (;n>0; n = Math.floor(n/10)){
        contador++
    }
    console.log('cantidad de digitos de', numero, 'es', contador)
}
contarDigiyos()