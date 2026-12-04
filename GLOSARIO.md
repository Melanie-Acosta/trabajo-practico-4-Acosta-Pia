# Glosario de TypeScript

### 1. TypeScript
Lenguaje de programación basado en JavaScript que incorpora tipos estáticos.

```typescript
let nombre: string = "Pia";
```

### 2. JavaScript
Lenguaje de programación que se utiliza principalmente para desarrollar aplicaciones web.

```javascript
console.log("Hola mundo");
```

### 3. Tipo de dato
Indica qué clase de valor puede almacenar una variable.

```typescript
let edad: number = 20;
```

### 4. String
Tipo de dato que representa una cadena de texto.

```typescript
let ciudad: string = "Formosa";
```

### 5. Number
Tipo de dato que representa números enteros o decimales.

```typescript
let precio: number = 1500;
```

### 6. Boolean
Tipo de dato que representa dos valores: verdadero (`true`) o falso (`false`).

```typescript
let estudiante: boolean = true;
```

### 7. Array
Estructura que permite almacenar varios valores del mismo tipo.

```typescript
let materias: string[] = ["Programación", "Matemática"];
```

### 8. Union Type
Permite que una variable acepte más de un tipo de dato.

```typescript
let codigo: string | number = 123;
```

### 9. Function
Bloque de código que realiza una tarea y puede recibir parámetros y devolver un resultado.

```typescript
function sumar(a: number, b: number): number {
    return a + b;
}
```

### 10. Interface
Permite definir la estructura y las propiedades que debe tener un objeto.

```typescript
interface Persona {
    nombre: string;
    edad: number;
}
```

### 11. Type
Permite crear un alias para un tipo de dato.

```typescript
type Dia = "Lunes" | "Martes";
```

### 12. Enum
Permite definir un conjunto de constantes con nombres.

```typescript
enum Estado {
    Pendiente,
    Completado
}
```