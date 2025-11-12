/*4. Números perfectos en una lista
Entrada:
numeros = [6, 10, 28, 30]
Proceso:
• Comparar cada número con la suma de sus divisores.
Salida:
Números perfectos: 6, 28
*/
function perfecto (){
    let n = [6,10,28,30]
    for(let i = 0; i < n.length; i++){
        let nem = n[i]
        let sumadedi = 0
        let divi = []
        for (let z = 1 ; z < nem ; z++){
            if(nem % z === 0){
                sumadedi += z 
                divi.push(z)
            } 
        }
        if(sumadedi === nem){
            console.log(' el numero ' + nem + ' es perfecto ')
        }else{
            console.log(' el numero ' + nem + ' no es perfectos ')
        }
    }
}
perfecto()