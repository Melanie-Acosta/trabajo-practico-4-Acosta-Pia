# Trabajo Práctico Integrador: Investigación en TypeScript

## Tema 1: Introducción a TypeScript

### ¿Qué es TypeScript?

TypeScript es un lenguaje de programación basado en JavaScript que agrega un sistema de tipos estáticos. Esto permite detectar errores relacionados con los tipos de datos antes de ejecutar el programa.

### ¿Quién desarrolla TypeScript?

TypeScript es desarrollado y mantenido por Microsoft. Es un proyecto de código abierto que cuenta con la colaboración de la comunidad de programadores.

### ¿Qué diferencias existen entre JavaScript y TypeScript?

JavaScript es un lenguaje de programación que se ejecuta directamente en los navegadores y en entornos como Node.js.

TypeScript incorpora características adicionales, como los tipos estáticos, interfaces y otras herramientas que ayudan a organizar y controlar el código. Antes de ejecutarse, normalmente se transforma en JavaScript.

### ¿Cuáles son las ventajas de TypeScript?

- Permite detectar errores antes de ejecutar el programa.
- Facilita el mantenimiento del código.
- Ayuda a organizar proyectos grandes.
- Mejora el autocompletado y las herramientas del editor.
- Permite trabajar con las características de JavaScript y agregar controles de tipos.

### ¿Cuál es la versión actual de TypeScript?

Al 4 de diciembre de 2026, la última versión estable publicada es TypeScript 7.0.2. La versión 7.1 se encuentra en etapa beta.

En este trabajo se utilizó TypeScript 7.0.2, instalado mediante npm.

### Fuentes consultadas

- [Documentación oficial de TypeScript](https://www.typescriptlang.org/docs/)
- [TypeScript para nuevos programadores](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html)
- [Versiones oficiales de TypeScript en GitHub](https://github.com/microsoft/TypeScript/releases)



## Tema 2: Crear y ejecutar un proyecto TypeScript

### ¿Cómo se instala TypeScript?

TypeScript se puede instalar mediante npm, el administrador de paquetes de Node.js.

El comando para instalarlo como dependencia de desarrollo es:

`npm install -D typescript`

### ¿Para qué sirve el archivo tsconfig.json?

Es el archivo de configuración de TypeScript. Permite establecer opciones para el compilador, como la versión de JavaScript que se generará, la carpeta donde están los archivos fuente y dónde se guardarán los archivos compilados.

### ¿Qué hace el comando tsc?

Es el compilador de TypeScript. Analiza los archivos `.ts` y los transforma en archivos JavaScript `.js`.

Se puede ejecutar con:

`npx tsc`

### ¿Qué diferencias existen entre tsc, tsx y node?

- **tsc:** compila los archivos TypeScript y genera JavaScript.
- **tsx:** permite ejecutar archivos TypeScript directamente, sin realizar una compilación manual previa.
- **node:** ejecuta archivos JavaScript mediante Node.js.

### Fuentes consultadas

- [Documentación oficial: TypeScript](https://www.typescriptlang.org/docs/)
- [Configuración de TypeScript (tsconfig.json)](https://www.typescriptlang.org/tsconfig/)
- [Documentación de tsx](https://tsx.is/)
- [Documentación oficial de Node.js](https://nodejs.org/docs/)



## Tema 3: Tipos de datos básicos

### ¿Cuáles son los tipos de datos básicos de TypeScript?

Los tipos básicos permiten indicar qué clase de información puede almacenar una variable.

- **string:** representa cadenas de texto.
- **number:** representa números enteros y decimales.
- **boolean:** representa valores verdaderos (`true`) o falsos (`false`).

### ¿Cómo se declaran arrays tipados?

Los arrays permiten almacenar varios elementos. En TypeScript se puede indicar qué tipo de dato contendrán.

Por ejemplo:

`let nombres: string[] = ["Ana", "Pia", "Juan"];`

En este caso, el array solamente acepta elementos de tipo string.

### ¿Qué son los Union Types?

Son tipos que permiten que una variable acepte dos o más tipos de datos diferentes.

Por ejemplo:

`let identificacion: string | number = 12345;`

Esta variable puede almacenar un texto o un número.

### ¿Por qué se recomienda evitar el tipo any?

El tipo any permite almacenar cualquier clase de dato, pero desactiva los controles de tipos de TypeScript sobre esa variable.

Por eso, se recomienda utilizar tipos específicos o Union Types cuando sea posible, para aprovechar la detección de errores y mantener un código más seguro.

### Fuentes consultadas

- [Tipos básicos de TypeScript](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [Arrays en TypeScript](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#arrays)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Tipo any](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#any)



## Tema 4: Funciones

### ¿Cómo se definen los tipos de parámetros en una función?

En TypeScript se indica el tipo de dato de cada parámetro después de su nombre, utilizando dos puntos.

Por ejemplo:

`function saludar(nombre: string) { return "Hola " + nombre; }`

En este caso, el parámetro nombre solamente acepta valores de tipo string.

### ¿Cómo se define el tipo de retorno?

Se indica después de los paréntesis de los parámetros, utilizando dos puntos.

Por ejemplo:

`function sumar(a: number, b: number): number { return a + b; }`

La función recibe dos números y devuelve un resultado de tipo number.

### ¿Qué son los parámetros opcionales?

Son parámetros que pueden omitirse al llamar a una función. Se identifican colocando un signo de interrogación (?) después del nombre.

Por ejemplo:

`function presentar(nombre: string, edad?: number) { }`

La función puede recibir solamente el nombre o también la edad.

### ¿Qué son los parámetros con valores predeterminados?

Son parámetros que tienen un valor asignado desde su definición. Si no se proporciona otro valor al llamar a la función, se utiliza el valor predeterminado.

Por ejemplo:

`function calcular(precio: number, descuento: number = 10) { }`

Si no se indica un descuento, se utiliza el 10 %.

### Fuentes consultadas

- [Documentación oficial: Declaraciones de funciones](https://www.typescriptlang.org/docs/handbook/2/functions.html)
- [Documentación oficial: Parámetros opcionales](https://www.typescriptlang.org/docs/handbook/2/functions.html#optional-parameters)



## Tema 5: Interfaces y Type

### ¿Qué es una interface y para qué se utiliza?

Una interface es una estructura que permite definir las propiedades y los tipos de datos que debe tener un objeto.

Se utiliza para establecer una estructura y facilitar la organización del código.

Por ejemplo:

`interface Persona { nombre: string; edad: number; }`

### ¿Qué es type?

Type permite crear alias para tipos de datos. Se puede utilizar para definir estructuras de objetos, tipos básicos, uniones y otras combinaciones.

Por ejemplo:

`type Producto = { nombre: string; precio: number; };`

### ¿Qué son las propiedades opcionales?

Son propiedades que no son obligatorias dentro de un objeto. Se indican colocando un signo de interrogación (?) después del nombre de la propiedad.

Por ejemplo:

`interface Persona { nombre: string; edad?: number; }`

En este caso, la propiedad edad puede estar presente o no.

### ¿Cuándo conviene utilizar interface y cuándo type?

Interface resulta útil para definir la estructura de objetos y permite extender otras interfaces.

Type es más flexible para crear alias, tipos unión, tipos literales y combinaciones de tipos.

Ambos permiten definir estructuras y mejorar la organización del código. La elección depende de lo que se necesite representar.

### Fuentes consultadas

- [Documentación oficial: Interfaces](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [Documentación oficial: Type Aliases](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-aliases)
- [Documentación oficial: Extensión de tipos](https://www.typescriptlang.org/docs/handbook/2/objects.html#extending-types)



## Tema 6: Enums y tipos literales

### ¿Qué es un enum?

Un enum es una estructura de TypeScript que permite definir un conjunto de valores constantes con nombres. Esto facilita trabajar con valores relacionados y mejora la legibilidad del código.

Por ejemplo:

`enum Estado { Pendiente, Enviado, Entregado }`

### ¿Qué es un tipo literal?

Un tipo literal permite limitar una variable a uno o varios valores específicos.

Por ejemplo:

`type Dia = "Lunes" | "Martes" | "Miércoles";`

En este caso, la variable solamente puede aceptar esos tres valores.

### ¿Qué similitudes y diferencias existen entre enums y tipos literales?

Ambos permiten limitar los valores que puede recibir una variable.

La diferencia es que enum define un conjunto de constantes con nombres, mientras que los tipos literales establecen directamente los valores permitidos.

### ¿En qué situaciones conviene utilizar cada uno?

Enum resulta útil cuando se necesita representar un conjunto de constantes relacionadas, como los estados de un pedido.

Los tipos literales son útiles cuando se quiere limitar una variable a valores específicos, como los días de la semana o los niveles de prioridad.

### Fuentes consultadas

- [Documentación oficial: Enums](https://www.typescriptlang.org/docs/handbook/enums.html)
- [Documentación oficial: Tipos literales](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types)
- [Documentación oficial: Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)