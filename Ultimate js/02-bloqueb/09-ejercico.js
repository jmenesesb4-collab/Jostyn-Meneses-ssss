/*9. Sumas sucesivas en una lista
Entrada:
numeros = [2, 3, 4]
veces = 4
Proceso:
• Repetir la suma de cada número veces veces.
Salida:
2 × 4 = 8
3 × 4 = 12
4 × 4 = 16
*/


function sumas(){
    let n = [2, 3, 4]
    let veces = 4

    for(let i = 0; i < n.length; i++){
        let num = n[i]
        let suma = 0
        let proceso = ''

        for(let z = 1; z <= veces; z++){
            suma += num
            proceso += num
            if(z < veces){
                proceso += ' + '
            }
        }

        console.log(num + ' × ' + veces + ' = ' + proceso + ' = ' + suma)
    }
}

sumas()

