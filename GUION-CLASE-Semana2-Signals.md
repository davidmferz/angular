# 🎤 Guion de clase — Semana 2
## Angular: Reactividad con Signals

> **Documento privado del profesor.** No es para proyectar a los alumnos: es tu speech para leer.
> Lee de corrido o por secciones. Lo que va **[entre corchetes]** son indicaciones para ti — NO se leen en voz alta.
> Los tiempos son aproximados; ajústalos a tu ritmo.

---

## ⏱️ Antes de empezar (preparación, 2 min antes de la clase)

[Ten listo lo siguiente para no improvisar:]
- [VS Code abierto en el proyecto `semana01`, con el archivo `src/app/app.ts` a la vista.]
- [Una terminal corriendo el servidor: escribe `ng serve` y espera a que diga *compiled successfully*.]
- [El navegador abierto en `http://localhost:4200`.]
- [La consola del navegador visible: clic derecho en la página → *Inspeccionar* → pestaña **Console**.]

---

## 1. Bienvenida (1–2 min)

"Hola a todas y todos, bienvenidos a la segunda semana de nuestro curso de Angular.

La clase pasada construimos nuestra primera aplicación: le pusimos un título, el nombre del autor y conocimos por encima qué es Angular. Hoy vamos a dar un paso muy importante: vamos a hacer que nuestra aplicación **reaccione**. Es decir, que cuando un dato cambie, la pantalla se actualice sola, sin que nosotros escribamos código extra.

A esa idea —que la interfaz se mantenga al día automáticamente cuando cambian los datos— le llamamos **reactividad**. Y la herramienta moderna que Angular nos da para lograrlo se llama **Signals**, o 'señales' en español.

Al terminar esta clase ustedes van a entender qué es un signal, cómo se crea, cómo se lee y cómo se modifica. Y van a ver en vivo un contador que sube y baja en la pantalla."

[Pausa breve. Pregunta para enganchar:] "¿Alguien aquí ha usado una hoja de cálculo, como Excel? … Perfecto, esa idea nos va a servir en un minuto."

---

## 2. Repaso rápido: ¿qué es Angular? (2 min)

"Antes del tema nuevo, recordemos en una frase qué es Angular.

Angular es un **framework** —una caja de herramientas ya armada— para desarrollo web. Lo crea y lo mantiene Google. Sirve para construir aplicaciones que viven dentro del navegador. Se programa con un lenguaje llamado **TypeScript**, que es JavaScript pero más ordenado y más seguro.

De hecho, nuestra propia app ya tiene un texto que explica esto. Véanlo en pantalla."

[Muestra el navegador y señala el párrafo que describe Angular. Lee una línea de ese párrafo en voz alta para conectarlo.]

---

## 3. La idea central: ¿qué es un Signal? (4–5 min)

"Vamos al corazón de la clase de hoy.

Imaginen una **caja con una etiqueta**. Dentro de la caja hay un valor; por ejemplo, el número cero. Esa caja tiene algo especial: cada vez que alguien cambia lo que hay adentro, la caja **avisa** a todos los que la estaban observando: '¡oigan, cambié!'.

Eso es un **signal**: una caja que guarda un valor y que avisa cuando ese valor cambia.

¿Y por qué es tan útil que avise? Porque la pantalla está 'observando' esa caja. Entonces, en cuanto el valor cambia, la pantalla se vuelve a dibujar sola con el valor nuevo. Nosotros no escribimos ni una línea extra para eso.

Aquí entra el ejemplo de Excel. Piensen: si en la celda A1 escribo un número, y en la celda A2 puse la fórmula `=A1*2`… ¿qué pasa cuando cambio A1? … Exacto: A2 se actualiza sola. Nadie aprieta un botón de 'recalcular'. Angular con Signals funciona igual: los datos cambian, y todo lo que dependía de ellos se actualiza solo."

[Muestra el archivo `src/app/app.ts` en VS Code. Señala esta línea:]

```ts
protected readonly contador = signal<number>(0);
```

"Miren cómo se crea un signal. Lo traduzco al español: 'creo una señal llamada **contador**, que guarda números, y empieza valiendo **cero**'. Esa es nuestra caja.

Y un detalle importantísimo, subráyenlo: para **leer** lo que hay dentro de un signal se usan **paréntesis**, así: `contador()`. Los paréntesis son la forma de decirle a Angular 'dame el valor de adentro'. Si lo escriben sin paréntesis, no obtienen el número: obtienen la caja completa. Recuérdenlo siempre: **un signal se lee con paréntesis**."

---

## 4. Valor derivado: `computed` (4 min)

"¿Se acuerdan de la fórmula de Excel `=A1*2`? Angular tiene exactamente eso, y se llama **computed**, o 'valor calculado'.

En nuestro proyecto tenemos esta línea:"

```ts
protected readonly doble = computed<number>(() => this.contador() * 2);
```

"La traduzco: '**doble** es un valor calculado que siempre vale lo que valga **contador**, multiplicado por dos'.

Lo interesante es que nosotros **nunca** le ponemos un valor a `doble` a mano. No hay ningún botón que diga 'cambiar doble'. El `doble` se recalcula **solito** cada vez que el `contador` cambia. Si el contador vale 4, el doble vale 8. Si el contador sube a 5, el doble pasa a 10 al instante."

[Pregunta a los alumnos para confirmar que entendieron:] "Si yo subo el contador a 7, ¿cuánto va a valer el doble? … Muy bien: 14."

---

## 5. Reaccionar a los cambios: `effect` (3–4 min)

"Hasta ahora la pantalla reacciona, y los valores calculados reaccionan. Pero ¿y si yo quiero que pase **algo más** cada vez que el contador cambia? Por ejemplo: dejar un registro, mandar un aviso, o guardar algo.

Para eso existe el **effect**, o 'efecto'. Un effect es como una **alarma**: ustedes la programan una sola vez, y se dispara automáticamente cada vez que cambia aquello que está vigilando.

En nuestro código está aquí:"

```ts
constructor() {
  effect(() => {
    console.log('[effect] contador cambió a:', this.contador());
  });
}
```

"Esto dice: 'cada vez que el contador cambie, escribe un mensaje en la consola'."

[Muestra la consola del navegador.] "Aquí, en esta consola, va a aparecer un mensaje cada vez que toquemos el contador. Es el effect haciendo su trabajo. En una aplicación real, en lugar de un mensajito, un effect podría guardar información o pedir datos a un servidor."

---

## 6. Cambiar el valor: `set` y `update` (4–5 min)

"Muy bien. Ya sabemos crear la caja, leerla, derivar valores y reaccionar. Falta lo más divertido: **cambiar** el valor. Y aquí Angular nos da dos formas. Las dos están en los botones de nuestra app.

**Forma 1 — `set`:** sirve para poner un valor nuevo, de forma directa."

```ts
decrementar(): void {
  this.contador.set(this.contador() - 1);
}
```

"Lo leemos: 'pon en el contador el valor actual, menos uno'. El botón **Decrementar** usa `set`.

**Forma 2 — `update`:** sirve cuando el valor nuevo **depende del valor anterior**. Le pasamos una pequeña instrucción."

```ts
incrementar(): void {
  this.contador.update(valor => valor + 1);
}
```

"Lo leemos: 'toma el valor que tengas y devuélvelo aumentado en uno'. El botón **Incrementar** usa `update`."

[Aclaración importante para los alumnos:] "Las dos formas funcionan. La diferencia práctica: cuando el valor nuevo se calcula a partir del que ya había —como sumar uno— lo más limpio y lo recomendado es **`update`**. Cuando simplemente quieren poner un valor sin importar el anterior, usan **`set`**. Hoy tienen un ejemplo de cada uno, uno en cada botón, para que comparen."

---

## 7. Mostrar algo según una condición: `@if` (3 min)

"Última pieza de la clase. A veces queremos que algo aparezca en pantalla **solo** cuando se cumple una condición.

Miren el final de nuestra plantilla, el archivo `app.html`:"

```html
@if (contador() === 10) {
  <p class="mensaje-meta">¡Llegaste a 10!</p>
}
```

"Esto se lee: 'si el contador es exactamente igual a 10, muestra el mensaje *¡Llegaste a 10!*'. Mientras el contador no valga 10, ese mensaje **ni siquiera existe** en la pantalla. En cuanto llega a 10, aparece. Y si sigue subiendo a 11, vuelve a desaparecer.

A esto se le llama **control de flujo** en la plantilla, y `@if` es la forma moderna de hacerlo en Angular."

---

## 8. Demostración en vivo (5 min)

[Cambia al navegador. Ten la consola visible a un lado. Habla mientras haces clic, despacio.]

"Vamos a verlo todo junto, funcionando.

1. Aquí está nuestro contador: empieza en **0**, y el doble también en **0**.
2. Le doy clic a **Incrementar**… el contador pasa a 1 y —miren— el doble pasó a 2 **solo**. Y aquí en la consola apareció el mensaje del effect.
3. Sigo subiendo: 2, 3, 4… el doble va 4, 6, 8, siempre el doble, sin que yo toque nada.
4. Le doy a **Decrementar**… y baja. Eso es el `set` trabajando.
5. Ahora voy a subir hasta **10**… [cuenta en voz alta mientras haces clic] …¡y ahí está! Apareció el mensaje *¡Llegaste a 10!*. Eso es el `@if`.
6. Subo una vez más, a 11… y el mensaje desaparece.

Todo esto —la pantalla actualizándose, el doble recalculándose, el mensaje apareciendo, la consola registrando— pasó **automáticamente**. Esa es la magia de los Signals: nosotros describimos las relaciones una sola vez, y Angular se encarga de mantener todo sincronizado."

---

## 9. Cierre y repaso (2–3 min)

"Recapitulemos lo que aprendimos hoy. Cinco palabras clave:

- **signal** — la caja que guarda un valor y avisa cuando cambia.
- **computed** — un valor que se calcula solo a partir de otros.
- **effect** — una acción que se dispara sola cuando algo cambia.
- **set** y **update** — las dos formas de cambiar el valor de un signal.
- **@if** — mostrar algo en pantalla solo si se cumple una condición.

Y la idea grande detrás de todo: **reactividad**. Los datos cambian, y la interfaz se mantiene al día sola."

[Preguntas rápidas para hacer oralmente y comprobar que entendieron:]
- "¿Cómo se lee el valor de un signal?" → *(con paréntesis: `contador()`)*
- "¿Cuánto vale `doble` si el contador vale 9?" → *(18)*
- "¿Cuál botón usa `update` y cuál usa `set`?" → *(Incrementar usa update, Decrementar usa set)*

"La próxima semana vamos a ver **[ESCRIBE AQUÍ EL TEMA DE LA SEMANA 3]**. Si tienen dudas, este es el momento. ¿Preguntas?"

---

## 🧰 Apéndice — respuestas por si un alumno pregunta

[Esta sección es solo tu apoyo. Úsala únicamente si alguien pregunta.]

- **"¿Por qué los paréntesis al leer el signal?"** → Porque un signal es, técnicamente, una función. Llamarla con `()` es pedirle su valor actual. Es la convención de Angular.
- **"¿Qué significa `readonly`?"** → Que la *caja* no se puede reemplazar por otra caja distinta. El *contenido* sí cambia (con `set` y `update`). Es una buena práctica de seguridad.
- **"¿Qué es `protected`?"** → Controla quién puede usar esa propiedad dentro del proyecto. Para esta clase basta saber que permite que la plantilla HTML la use. No se detengan ahí.
- **"¿Qué es `signal<number>`?"** → El `<number>` le avisa a TypeScript que esa caja solo guarda números. Si intentan meter texto, el editor marca el error de inmediato.
- **"¿`computed` se puede cambiar a mano?"** → No. Un `computed` es de solo lectura: su valor siempre sale de su fórmula. Si necesitan algo que se pueda cambiar a mano, eso es un `signal`, no un `computed`.
- **Si el navegador se queda en blanco:** revisa que `ng serve` siga corriendo en la terminal (sin errores en rojo) y refresca `http://localhost:4200`.

---

## 📋 Chuleta exprés (mira esto 30 segundos antes de entrar)

| Concepto | Para qué sirve | En el código |
|---|---|---|
| `signal` | Guardar un valor que cambia | `contador = signal(0)` |
| Leerlo | Obtener el valor | `contador()` ← con paréntesis |
| `computed` | Valor que se calcula solo | `doble = computed(() => contador() * 2)` |
| `effect` | Reaccionar a un cambio | `effect(() => console.log(...))` |
| `set` | Poner un valor nuevo directo | `contador.set(5)` |
| `update` | Cambiar usando el valor anterior | `contador.update(v => v + 1)` |
| `@if` | Mostrar algo bajo condición | `@if (contador() === 10) { ... }` |

**Mensaje único que no se te puede olvidar:** *los datos cambian → la pantalla se actualiza sola. Eso es reactividad con Signals.*
