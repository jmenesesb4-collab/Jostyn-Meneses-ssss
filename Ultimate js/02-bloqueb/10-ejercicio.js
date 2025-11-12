/*10. Restas sucesivas en una lista
Entrada:
numeros = [15, 22, 30]
valor_resta = 4
Proceso:
• Restar repetidamente hasta que el resultado sea menor que el valor restado.
Salida:
15 → 3
22 → 2
30 → 2
*/


function restas(){
    let n = [15, 22, 30]
    let valorresta = 4

    for(let i = 0; i < n.length; i++){
        let num = n[i]
        let contador = 0
        let proceso = ''

        for(let z = num; z >= valorresta; z -= valorresta){
            contador++
            proceso += z
            if(z - valorresta >= valorresta){
                proceso += ' - ' + valorresta + ' = '
            }
        }

        console.log(num + ' → ' + contador + ' (' + proceso + ')')
    }
}

restas()
