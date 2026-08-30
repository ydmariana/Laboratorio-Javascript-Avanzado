# Sistema de Registro de Eventos Asíncronos

Implementación de un sistema que ejecuta 8 eventos asíncronos (simulados con `setTimeout`) y registra su latencia, comparando tres estilos distintos de manejo de asincronía en JavaScript: **Callbacks anidados**, **Promesas encadenadas (`.then`)** y **`async/await`**.

## Estructura del repositorio
```
├── Paso1/
│   ├── async.js         # Implementación con async/await
│   ├── callback.js      # Implementación con callbacks anidados
│   ├── function.js      # Módulo compartido: cálculo y presentación de resultados
│   └── promise.js       # Implementación con Promesas (.then encadenado)
└── casoLimite/
    └── casoLimite.js    # Caso límite: carrera entre callback y Promesa
```

Cada archivo ejecuta 8 eventos con distintos tiempos de espera (delays), registra su `scheduledTime` (tiempo esperado) y `realTime` (tiempo real de resolución), y al finalizar llama a `Results()` para procesar el registro completo.

## Estructura de objetos

Cada evento se registra como un objeto con la siguiente forma:

```javascript
{
  eventName: 'eventOne',
  eventType: 'aviso corto',      // o 'aviso largo'
  scheduledTime: 1234567890,     // tiempo esperado de resolución
  realTime: 1234567895           // tiempo real de resolución
}
```

Todos los eventos resueltos se acumulan en un arreglo (`register`) que luego se pasa a `function.js` para su procesamiento.

## Procesamiento de resultados (`function.js`)

`function.js` recibe el arreglo `register` y aplica métodos funcionales de arreglos:

- **`reduce()`** → calcula la latencia total y promedio (`realTime - scheduledTime`).
- **`filter()` + `map()`** → obtiene los nombres de los eventos con un desvío mayor a 100 ms.
- **`find()`** → detecta el primer evento que llegó fuera de orden respecto a su `scheduledTime`.

El módulo separa las responsabilidades en dos funciones:

- `calculateResults(register)` : realiza únicamente los cálculos y devuelve un objeto `{ averageLatency, filteredEvents, outOfOrderEvent }`.
- `printResults(register, results)` : se encarga solo de imprimir los resultados en consola.
- `Results(register)` : función de entrada que orquesta ambas, con manejo de errores mediante `try/catch`.

## Comparación de los tres estilos

| Estilo | Manejo de errores | Característica principal |
|---|---|---|
| Callbacks | `try/catch` dentro de cada callback | Anidamiento profundo ("callback hell") |
| Promesas (`.then`) | `.catch()` al final de la cadena | Encadenamiento secuencial explícito |
| `async/await` | `try/catch` alrededor de los `await` | Sintaxis más lineal y legible |

## Caso límite 

Se incluye un escenario de carrera entre un callback y una Promesa que comparten estado, diseñado para poner a prueba el modelo de ejecución de JavaScript (macrotasks vs. microtasks).
