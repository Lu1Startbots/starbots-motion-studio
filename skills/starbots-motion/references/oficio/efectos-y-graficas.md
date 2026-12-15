# Efectos de producto y gráficas animadas

> **Procedencia.** Síntesis propia en español (edición Starbots), adaptada a Remotion, de:
> - el catálogo de 16 efectos y la guía de gráfica animada de [charlie947/motion-graphics-skills](https://github.com/charlie947/motion-graphics-skills)
>   @ `229022e` (MIT © 2026 Charlie Hills);
> - los principios de Disney aplicados a visualización de datos de [dylantarre/animation-principles](https://github.com/dylantarre/animation-principles)
>   @ `8359713` (MIT © 2024 Dylan Tarre).
>
> Ambos los conocimos a través del agregador [VisualxIntelligence/motion-tools-and-skills](https://github.com/VisualxIntelligence/motion-tools-and-skills)
> @ `2fae287` (MIT © 2026 Ahmed Albadri). Los nombres de los efectos y el reloj de 8 s son de Charlie Hills; las
> recetas en frames y el código de Remotion son nuestros. Licencias en `third_party/licenses/`.

**Cuándo leerlo:** cuando el video tiene que mostrar un producto "haciendo algo", cuando hay cifras o
gráficas, y cuando necesitas un loop corto para LinkedIn, un newsletter o un post.

## 1. El reloj de 8 segundos (loops)

Todo efecto en loop usa el mismo reloj (240 f a 30 fps):

| Fase | Frames | Qué pasa |
|---|---|---|
| Inicio | 0 | estado inicial, completo y legible desde el frame 0 |
| Cambio | 0–66 | **un solo** cambio, `ease.inOut` (cúbica) |
| Sostén | 66–198 | estado final; algo pequeño sigue vivo (un brillo, un cursor) para que no parezca congelado |
| Regreso | 198–240 | todo vuelve al inicio con suavidad |
| Loop | 240 | idéntico al frame 0, píxel por píxel |

Dentro del cambio, las partes arrancan en tres tiempos: **temprano** (0–24 f), **medio** (24–42 f) y
**tarde** (42–66 f). Así el cambio se lee como coreografía y no como un bloque.

```tsx
const LOOP = 240;
const t = frame % LOOP;
const change = interpolate(t, [0, 66, 198, 240], [0, 1, 1, 0], {
  easing: ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp",
});
```

Comprueba el loop con dos stills: `--frame=0` y `--frame=239` deben verse prácticamente iguales.

## 2. Los 16 efectos (qué son y cuándo usarlos)

**Interfaces: mostrar un producto haciendo algo**

| # | Efecto | Qué pasa | Úsalo para |
|---|---|---|---|
| 01 | Botón → reproductor | un botón pequeño crece hasta ser un reproductor de video | demos, lanzamientos |
| 02 | Búsqueda → resultados | se abre un buscador, la consulta se escribe sola y los resultados se apilan | buscadores, IA, catálogos |
| 03 | Tarjeta → espacio de trabajo | una tarjeta se abre en el editor al que pertenece | apps de productividad |
| 04 | Pestañas → paneles | la pestaña activa se desliza y el panel cambia con ella | recorridos de funciones |

**Datos y listas: que el punto aterrice**

| # | Efecto | Qué pasa | Úsalo para |
|---|---|---|---|
| 05 | Morph de gráfica | seis barras se vuelven una línea por sus propias cimas | resultados semanales, reportes |
| 06 | Zoom a dashboard | un KPI sale del dashboard y llena el cuadro | la cifra que importa |
| 07 | Pila con resorte | una pila de tarjetas se abre en abanico y la de arriba rebota | planes, opciones, features |
| 08 | Dock magnético | los íconos de un dock crecen cuando pasa el cursor | integraciones, herramientas |

**Tipografía: que las palabras se muevan**

| # | Efecto | Qué pasa | Úsalo para |
|---|---|---|---|
| 09 | Texto enmascarado | una imagen sube a través de las letras de una palabra grande | portadas, hooks |
| 10 | Texto elástico | cada letra se estira sobre una línea base fija | marcas juguetonas |
| 11 | Texto → diagramación | un titular se reacomoda en una página completa | blogs, newsletters |
| 12 | Revelado de imagen | persianas oscuras se retiran y descubren una imagen | antes/después, fotos |

**Sistemas: explicar cómo se conectan las cosas**

| # | Efecto | Qué pasa | Úsalo para |
|---|---|---|---|
| 13 | Cambio de perspectiva | las capas planas de una página se separan en profundidad | arquitectura, "cómo está hecho" |
| 14 | Lupa de vidrio | una lente baja por un reporte borroso y enfoca la fila de abajo | auditorías, hallazgos |
| 15 | Caminos que fluyen | pulsos de luz viajan de una fuente, por tres canales, a un resultado | pipelines, automatizaciones |
| 16 | Logo de partículas | puntos dispersos vuelan y forman un logo | cierres de marca |

Reglas comunes: un solo cambio por efecto; nada se desvanece para ser reemplazado (se transforma); el
texto de muestra se reemplaza por las palabras reales de la persona; colores siempre desde `brand.json`.

## 3. Gráficas animadas sin mentir

1. **Pide los números y espera.** Título, etiquetas, valores exactos y si son reales o de ejemplo. Los
   datos de ejemplo llevan "Datos ilustrativos" visible en todos los frames. Nunca redondees, cambies
   formato ni agregues una cifra. Guárdalos en un archivo de hechos (ver `tecnicas-de-render.md`).
2. **El marco no se mueve.** Título, etiquetas y ejes quietos; solo cambia la gráfica.
3. **Los valores no cambian durante la animación.** La animación es una transición entre estados
   correctos (barras → línea con los mismos seis valores). Por eso se confía en ella.
4. **La línea se dibuja**, no aparece con un fundido (`strokeDasharray` + `strokeDashoffset` en SVG).
5. **Cifras tabulares**: `fontVariantNumeric: "tabular-nums"` para que los dígitos no bailen.

### Principios de Disney aplicados a datos

| Principio | En una gráfica |
|---|---|
| Puesta en escena | lo más importante primero; atenúa lo demás |
| Acción continuada / superpuesta | la cuadrícula aparece antes que los datos; las etiquetas se asientan después que sus barras |
| Aceleración y desaceleración | todo cambio de valor con `ease.inOut`; sin saltos |
| Arco | las tortas barren en sentido horario desde las 12 |
| Acción secundaria | la etiqueta cuenta mientras la barra crece (`Counter`) |
| Exageración | resalta el cambio significativo (pulso o brillo), **nunca** el dato en sí |
| Dibujo sólido | escalas constantes durante la animación |

### Tiempos por tipo de gráfica (a 30 fps)

| Gráfica | Entrada | Actualización |
|---|---|---|
| Barras | 12 f escalonadas | 9 f |
| Línea | 18 f dibujándose | 12 f |
| Torta | 15 f de barrido | 9 f |
| Dispersión | 9 f escalonadas | 6 f |
| Dashboard | 15–24 f en cascada | 9 f |

## 4. Receta en Remotion: barra que crece con su cifra

```tsx
const grow = springAt(frame, fps, delay, springs.smooth);       // 0 → 1 sin rebote visible
const h = maxH * (value / maxValue) * grow;
<div style={{ height: h, background: brand.colors.accent, borderRadius: 8 * u }} />
<Counter to={value} duration={20} delay={delay} />             // la etiqueta acompaña a la barra
```

Un color de énfasis por gráfica (la serie que importa); el resto en `brand.colors.muted`.
