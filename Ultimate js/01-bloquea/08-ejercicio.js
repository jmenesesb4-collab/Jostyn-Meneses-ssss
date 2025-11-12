/*8. Factorial de un número
Descripción:
Calcular el producto de todos los enteros desde 1 hasta n.
Proceso:
1. Iniciar fact = 1.
2. Multiplicar en cada paso fact = fact × i.
3. Repetir hasta i = n.
Ejemplo paso a paso:
5! = 5 × 4 × 3 × 2 × 1 = 120
Salida:
5! = 120
*/
function factorialnum(){
    let n = parseInt(prompt('ingresar el numero'))
    let fact = 1
    let proceso = ''
    for(let i = 1 ; i <= n ; i++){
        fact = fact * i
        proceso += i 
        if( i < n){
            proceso += 'x'

        }
    }
    console.log( n +'!', '=', proceso, '= ' ,fact)
}
factorialnum()