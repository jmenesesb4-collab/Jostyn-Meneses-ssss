/*7. Contar dígitos de varios números
Entrada:
numeros = [45, 678, 12345]
Proceso:
• Dividir cada número entre 10 y contar iteraciones.
Salida:
45 → 2 dígitos
678 → 3 dígitos
12345 → 5 dígitos
*/
function contardigitos (){
    let n = [45, 678, 12345]  
    for (let i = 0; i < n.length; i++) {  
        let numero = n[i]      
        let cantidad = 0       
        for (let z = numero; z > 0; z = Math.floor(z / 10)) {
            cantidad++      
        }

        console.log(numero + ' → ' + cantidad + ' dígitos')
    }
}

contardigitos()
