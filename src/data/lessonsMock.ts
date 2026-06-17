import type { Lesson } from '../types/lesson.types';

export const lessonsMock: Lesson[] = [
  {
    id: 'js-01',
    title: 'Variables y Constantes',
    isCompleted: false,
    content: `# Variables y Constantes

En JavaScript, las **variables** son contenedores para almacenar datos que pueden cambiar durante la ejecución del programa.

## Declarar variables

Usa \`let\` cuando el valor puede cambiar:

\`\`\`javascript
let nombre = "Ana";
nombre = "Carlos";
\`\`\`

Usa \`const\` cuando el valor no debe reasignarse:

\`\`\`javascript
const PI = 3.14159;
\`\`\`

## Reglas básicas

- Los nombres pueden contener letras, números, \`_\` y \`$\`.
- Deben comenzar con una letra, \`_\` o \`$\`.
- JavaScript distingue mayúsculas de minúsculas (\`nombre\` ≠ \`Nombre\`).

## Evita var

\`var\` es la forma antigua de declarar variables. Prefiere \`let\` y \`const\` para un código más predecible.`,
  },
  {
    id: 'js-02',
    title: 'Tipos de Datos',
    isCompleted: false,
    content: `# Tipos de Datos

JavaScript es un lenguaje **dinámicamente tipado**: una variable puede contener distintos tipos de valores.

## Tipos primitivos

- **string**: texto entre comillas → \`"Hola"\`
- **number**: enteros y decimales → \`42\`, \`3.14\`
- **boolean**: \`true\` o \`false\`
- **undefined**: variable declarada sin valor asignado
- **null**: ausencia intencional de valor

## Ejemplo

\`\`\`javascript
const edad = 25;           // number
const activo = true;       // boolean
const usuario = null;      // null
let direccion;             // undefined
\`\`\`

## typeof

El operador \`typeof\` te permite conocer el tipo de un valor:

\`\`\`javascript
typeof "Hola"    // "string"
typeof 42        // "number"
typeof true      // "boolean"
\`\`\``,
  },
  {
    id: 'js-03',
    title: 'Operadores',
    isCompleted: true,
    content: `# Operadores

Los operadores permiten realizar operaciones sobre valores y variables.

## Aritméticos

\`\`\`javascript
let a = 10;
let b = 3;

a + b   // 13  (suma)
a - b   // 7   (resta)
a * b   // 30  (multiplicación)
a / b   // 3.33... (división)
a % b   // 1   (módulo / resto)
\`\`\`

## Comparación

\`\`\`javascript
5 == "5"   // true  (igualdad con coerción)
5 === "5"  // false (igualdad estricta)
5 !== "5"  // true
10 > 3     // true
\`\`\`

## Lógicos

\`\`\`javascript
true && false  // false (AND)
true || false  // true  (OR)
!true          // false (NOT)
\`\`\`

> Usa siempre \`===\` y \`!==\` para comparaciones estrictas y evitar errores sutiles.`,
  },
];
