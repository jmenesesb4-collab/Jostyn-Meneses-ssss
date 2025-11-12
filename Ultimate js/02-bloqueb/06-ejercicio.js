/*6. Invertir varios números
Entrada:
numeros = [123, 456, 780]
Proceso:
• Extraer los dígitos en orden inverso usando ciclos.
Salida:
123 → 321
456 → 654
780 → 87
*/
function invertir (){
    let n = [ 123, 456, 780]
   for(let i = 0; i <  n.length ; i++){
    let nemo = n[i]
    let invertido = 0
     for (let z = nemo; z > 0; z = Math.floor(z / 10)) {
            let digito = z % 10              
            invertido = invertido * 10 + digito 
        }

        console.log(n[i] + ' → ' + invertido)
    }
}

invertir()
   
