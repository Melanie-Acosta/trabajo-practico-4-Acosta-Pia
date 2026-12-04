function saludar(nombre: string): string {
    return "Hola, " + nombre;
}

function sumar(numero1: number, numero2: number): number {
    return numero1 + numero2;
}

function presentar(nombre: string, edad?: number): string {
    if (edad !== undefined) {
        return nombre + " tiene " + edad + " años.";
    }

    return "Hola, " + nombre;
}

function calcularPrecio(precio: number, descuento: number = 10): number {
    return precio - (precio * descuento / 100);
}

console.log(saludar("Pia"));
console.log("Resultado de la suma:", sumar(10, 5));
console.log(presentar("Pia"));
console.log(presentar("Pia", 20));
console.log("Precio con descuento:", calcularPrecio(1000));