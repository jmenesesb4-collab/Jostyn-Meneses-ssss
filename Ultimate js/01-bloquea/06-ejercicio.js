/*6. Invertir los dígitos de un número
Descripción:
Mostrar el número al revés.
Proceso:
1. Tomar el último dígito con % 10.
2. Agregarlo al nuevo número multiplicando por 10 cada vez.
3. Dividir el número original entre 10 hasta llegar a 0.
Ejemplo:
n = 1234
Paso 1: tomar 4 → 4
Paso 2: tomar 3 → 43
Paso 3: tomar 2 → 432
Paso 4: tomar 1 → 4321
Salida:
Número invertido: 4321
*/
function invertirdigitos (){
     let n = parseInt(prompt('ingrese el numero'))
     let original = n
     let invertido = 0
for (; n > 0; n = Math.floor(n / 10)) {
  let digito = n % 10;           
  invertido = invertido * 10 + digito; 
}

console.log("Número invertido:",original,'=', invertido);

}
invertirdigitos()