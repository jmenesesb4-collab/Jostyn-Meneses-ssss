/*2. Divisores de varios números
Entrada:
numeros = [6, 10, 15]
Proceso:
• Recorrer cada número y calcular sus divisores.
Salida:
6 → 1, 2, 3, 6
10 → 1, 2, 5, 10
15 → 1, 3, 5, 15
*/
function divisoresdevariosnum(){
    let n = [6,10,15]
    for(let i = 0; i < n.length; i++){
        let num = n[i]
        let div = ''
        for( let z = 1 ; z <= num; z++){
            if(num % z === 0){
            div += z + ','
            }
        }
        console.log('los divisores de ' + num+ ' son ' + div)
    }
}
divisoresdevariosnum()