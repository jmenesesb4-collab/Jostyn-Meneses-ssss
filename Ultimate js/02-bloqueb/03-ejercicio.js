/*3. Suma de divisores de varios números
Entrada:
numeros = [6, 12, 28]
Proceso:
• Calcular los divisores y sumarlos para cada número.
Salida:
6 → 12
12 → 28
28 → 56
*/
function sumadedivisores(){
    let n = [6,12,28]
    for(let i = 0; i < n.length; i++){
        let nemu = n[i]
        let sumadediv = 0
        let Proceso = []
        for(let z = 1; z <= nemu; z++ ){
            if(nemu % z === 0){
                sumadediv += z
                Proceso.push(z)
            }
        }
        console.log('la suma de los divisores de ' + nemu + ' '+ ': ' +  Proceso.join(' + ') + ' = ' + sumadediv)
    }
}
sumadedivisores()