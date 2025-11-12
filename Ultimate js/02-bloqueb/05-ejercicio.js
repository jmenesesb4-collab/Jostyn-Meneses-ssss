/*5. Números primos en una lista
Entrada:
numeros = [5, 6, 7, 8, 11]
Proceso:
• Verificar si cada número solo tiene dos divisores.
Salida:
Primos: 5, 7, 11
*/
function primos() {
    let n = [ 5,6,7,8,11]
    for(let i = 0 ; i < n.length; i++){
        let nimu = n[i]
        let divisor = 0
        for(let z = 1; z <= nimu; z++){
            if(nimu % z === 0){
                divisor++
            }
        }
        if(divisor === 2){
            console.log('el numero ' + nimu + ' es primo ')
        }else{
            console.log('el numero ' + nimu + ' no es primo ')
        }
    }
}
primos()