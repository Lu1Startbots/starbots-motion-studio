# Cámara, cortes y mundo persistente

> **Procedencia.** Síntesis propia en español (edición Starbots), adaptada a Remotion, de las ideas de
> cinematografía y "reel craft" de [Lob0Garou/opus-visual-motion-engine](https://github.com/Lob0Garou/opus-visual-motion-engine)
> @ `6e73321` (MIT © 2026 Yuri Queiroz Lobo): movimientos de cámara como transformación del contenedor,
> cortes como *handoff*, mundo persistente, tesis + dispositivo + registros, settle-hold y trampas de
> determinismo. Solo tomamos los conceptos propios del autor y los redactamos con nuestras palabras.
> Licencia: `third_party/licenses/Lob0Garou-opus-visual-motion-engine.txt`.

**Cuándo leerlo:** al planear las transiciones del storyboard (columna "Sale por"), cuando el video
"parece un slideshow", y antes de escribir cualquier movimiento de cámara.

## 1. La cámara es un contenedor

En Remotion no hay cámara: hay un `<AbsoluteFill>` que envuelve la escena y se transforma. Cinco
movimientos legítimos:

| Movimiento | Cómo | Para qué |
|---|---|---|
| Push-in / pull-out | `scale` del contenedor 1 → 1.05–1.15 en 24–36 f, `ease.inOut` | enfocar un detalle o revelar contexto |
| Paneo | `translate` del contenedor hacia otra zona | recorrer un diagrama de izquierda a derecha |
| Reencuadre | un elemento crece hasta ser el escenario de la siguiente escena | una tarjeta que se vuelve el panel siguiente |
| Push-through (corte) | acelera hacia un objeto (`ease.in`), el corte cae en pleno movimiento; la escena nueva arranca con velocidad y frena (`ease.out` fuerte) | un solo movimiento a través del corte |
| Iris | el interior de un objeto (un anillo, una pantalla, una lente) crece hasta ser el fondo siguiente | cambio de "mundo" o registro |

Prohibido: deriva aleatoria, parallax sin motivo narrativo, rotar todo el escenario y mover la cámara
mientras alguien lee.

```tsx
// Push-in lento de toda la escena, de 1 a 1.06 en 30 frames.
const zoom = interpolate(frame, [0, 30], [1, 1.06], { easing: ease.inOut, extrapolateRight: "clamp" });
return <AbsoluteFill style={{ transform: `scale(${zoom})` }}>{children}</AbsoluteFill>;
```

### Gramática de planos

- **Plano de establecimiento:** amplio y calmo, 30–60 f. Plantea el lugar o la pregunta.
- **Plano de detalle:** cerrado y corto, 15–30 f. Muestra el número o la palabra que prueba el punto.
- **Plano de regreso:** vuelve a amplio antes de salir, para que la salida no se sienta como un corte
  abrupto.
- No abras y cierres con el mismo encuadre, salvo que la pieza sea un loop.

## 2. Los cortes pasan el cuadro, no lo vacían

"Termina la escena → pantalla vacía → aparece la siguiente" se lee como presentación de diapositivas.
Cada corte debe tener un **portador**: algo que se mueve y entrega el cuadro a la escena siguiente.
Escribe en el storyboard, por cada corte, una fila con su tipo:

| Tipo | Qué carga el cuadro | Usar cuando |
|---|---|---|
| `match` | el mismo objeto en el mismo lugar, tamaño y color | la historia continúa |
| `push` | la cámara acelera dentro de un objeto y la siguiente escena sale de la profundidad | recorrer el espacio |
| `iris` | el interior de un objeto se vuelve el fondo siguiente | entrar a otro mundo o registro |
| `morph` | un objeto cambia de estado (una cifra se vuelve tarjeta, una barra se vuelve columna) | mismo dato, otra forma |
| `collapse` | todo converge en un objeto que siembra la escena siguiente | cerrar un argumento (p. ej. todo colapsa en el logo) |
| `cut` | corte duro, idealmente en un golpe del beat | cambio de tema |
| `dip` | pausa deliberada por un cuadro vacío | el único tipo que puede pasar por vacío |

**Rampa de velocidad en el corte:** lo que sale acelera y el corte cae a mitad del movimiento; lo que
entra arranca a velocidad y se asienta. El ojo lee un solo movimiento continuo.

En `TransitionSeries`, la transición es solo el puente: el portador lo diseñas tú en las dos escenas,
calculando la pose final de una y la inicial de la otra desde **la misma constante** (`const POSE_LOGO = {x, y, s}`).

## 3. Una idea: tesis, dispositivo y dos registros

1. **Tesis.** Una frase, idealmente con las palabras del propio cliente, repartida entre escenas como
   una oración que corre. El espectador lee un argumento, no siete subtítulos sueltos.
2. **Dispositivo.** Un objeto o metáfora persistente que carga toda la pieza y pertenece al mundo del
   tema: un reloj que avanza, una ruta, un contador, una sola gráfica que cambia de estado. Aparece en
   los primeros 2 s y paga en el momento firma.
3. **Registros.** El problema y la respuesta se ven distintos (oscuro → claro, caos → orden). El cambio
   de registro ES el momento firma: uno por pieza, y pasa a través de un objeto (iris o morph), no con
   un fundido.

## 4. Mundo persistente

- Lo que persiste entre escenas conserva posición y escala exactas a través del corte, o se transforma
  a propósito.
- Una sola zona ancla para los titulares por registro (p. ej. arriba a la izquierda), para que el ojo
  sepa dónde leer.
- Los contadores llegan a su valor final antes del corte; nunca cortes con un número "volando".

## 5. Settle-hold y tiempo de lectura

- Después de que un grupo llega, se queda **quieto** antes de salir: ≥ 12 f (0.4 s) para formas; para
  texto, el tiempo de lectura.
- Tiempo de lectura mínimo ≈ **1.2 s por cada 8 palabras** (≈ 36 f a 30 fps). Más texto = más tiempo o
  menos texto.
- El texto nunca entra en menos de 5 f, y la palabra termina de asentarse antes de que entre el
  siguiente elemento.
- Cierre: marca, nombre y una línea. Lo accesorio se desvanece para que el último cuadro quede limpio.

## 6. Trampas de determinismo (solo se ven en los frames)

- **Texturas que derivan medio píxel:** una retícula de puntos movida con fracciones de píxel se
  rasteriza distinto según el frame anterior. Muévela en píxeles enteros (`Math.round`).
- **Transformaciones "identidad" que se quedan:** `translateY(0px) rotate(0deg)` deja el elemento en su
  propia capa y el antialiasing cambia. Cuando la animación terminó, escribe `transform: "none"`.
- **Fuentes que cargan glifos tarde:** un `✓` o `●` que aparece a los 3 s puede cargar su subconjunto
  después de empezar la captura. Carga las fuentes con `@remotion/google-fonts` (bloquea el render
  hasta que están listas) y evita glifos fuera del subconjunto cargado.
- **Azar sin semilla:** nunca `Math.random()`; usa `random("semilla")` de Remotion.

## 7. Revisión

Antes del render final, saca stills del último frame antes y el primero después de cada corte
(`npx remotion still … --frame=N`). Pregunta: ¿el corte pasa el cuadro a través del objeto declarado?
¿El titular está en su zona? ¿Cada formación se asienta antes de irse?
