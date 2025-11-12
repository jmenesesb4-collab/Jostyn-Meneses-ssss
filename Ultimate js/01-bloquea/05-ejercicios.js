/*5. Verificar si un número es primo
Descripción:
Un número primo solo tiene dos divisores: 1 y él mismo.
Proceso:
1. Recorrer del 2 hasta n-1.
2. Si n % i == 0, no es primo.
Ejemplo:
n = 11
Divisores: 1 y 11 → primo
n = 12
Divisores: 1, 2, 3, 4, 6, 12 → no primo
Salida:
11 es un número primo.
*/
function numprimods(){
    let n = parseInt(prompt('ingrese el numero'))
    let divisores = 0
    for(let i = 1; i <= n ; i++){
        if(n % i === 0){
            divisores++
        }
    }
    if( divisores === 2){
        console.log('el numero',n,'es primo')
    }else{
        console.log ('el numero', n,'no es primo')
    }
}
numprimods()