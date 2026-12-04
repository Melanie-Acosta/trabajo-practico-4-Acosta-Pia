interface Persona {
    nombre: string;
    edad: number;
    ciudad?: string;
}

const persona1: Persona = {
    nombre: "Pia",
    edad: 20
};

type Producto = {
    nombre: string;
    precio: number;
    disponible: boolean;
};

const producto1: Producto = {
    nombre: "Notebook",
    precio: 500000,
    disponible: true
};

console.log("Persona:", persona1);
console.log("Producto:", producto1);