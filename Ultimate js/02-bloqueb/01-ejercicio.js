/*1. Serie de Fibonacci para varios términos
Entrada:
n_valores = [5, 8, 10]
Proceso:
• Para cada n, generar la serie.
• Usar un ciclo que sume los dos anteriores.
Salida:
Fibonacci(5): 0, 1, 1, 2, 3
Fibonacci(8): 0, 1, 1, 2, 3, 5, 8, 13
Fibonacci(10): 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
*/
function fibonacci() {
    let nvalores = [5, 8, 10] 
    for (let i = 0; i < nvalores.length; i++) {
        let n = nvalores[i]
        let a = 0
        let b = 1
        let serie = a + ', ' + b

        for (let j = 2; j < n; j++) {
            let c = a + b
            serie += ', ' + c
            a = b
            b = c
        }

        console.log('Fibonacci(' + n + '): ' + serie)
    }
}
fibonacci()