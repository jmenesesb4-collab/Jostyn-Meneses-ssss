/*8. Factorial de varios números
Entrada:
numeros = [3, 4, 5]
Proceso:
• Multiplicar valores consecutivos hasta n.
Ejemplo:
5! = 5 × 4 × 3 × 2 × 1 = 120
Salida:
3! = 6
4! = 24
5! = 120
*/
/*8. Factorial de varios números
Entrada:
numeros = [3, 4, 5]
Proceso:
• Multiplicar valores consecutivos hasta n.
Ejemplo:
5! = 5 × 4 × 3 × 2 × 1 = 120
Salida:
3! = 6
4! = 24
5! = 120
*/

function factorial(){
    let n = [3, 4, 5]

    for(let i = 0; i < n.length; i++){
        let nimi = n[i]
        let fact = 1
        let proceso = ''

        for(let z = nimi; z >= 1; z--){
            fact = fact * z
            proceso += z
            if(z > 1){
                proceso += ' x '
            }
        }

        console.log(nimi + '! = ' + proceso + ' = ' + fact)
    }
}

factorial()
