# Figuras técnicas isométricas: el objeto es la explicación

> **Procedencia.** Síntesis propia en español (edición Starbots), adaptada a video, de los principios
> de [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) @ `1482e84` (MIT © 2026 Ryan). Anatomy
> construye figuras SVG interactivas para la web; aquí tomamos su criterio de dibujo (objeto real,
> muchas piezas, cuatro tonos, orden del pintor, calma) y lo llevamos a escenas de Remotion. No
> incluimos su kit ni sus ejemplos. Licencia: `third_party/licenses/wheresryan22-anatomy.txt`.

**Cuándo leerlo:** para explicar cómo funciona algo técnico (un sistema, una API, un proceso, una
máquina) con una ilustración en vez de cajas y flechas.

## 1. Qué hace que una figura se sienta "hecha"

1. **Un objeto real que se podría construir.** Un banco de pruebas, un manómetro, una cajonera, un
   plotter, una cerradura. Se reconoce de un vistazo. Inventado para el tema, nunca calcado.
2. **Muchas piezas pequeñas y precisas.** Una figura buena tiene decenas de sólidos (base sobre patas,
   rieles con regla, carro sobre bujes, perillas, resortes, tornillos como puntos).
3. **Volumen.** Grosor real, lados en cuatro tonos, tapas más claras, biseles y un halo suave debajo.
4. **Calma.** Líneas finas, paleta contenida, **un solo acento iluminado** que dice dónde mirar.
5. **Verdad.** Si hay una lectura (un número, una aguja), es correcta y sigue al modelo.

## 2. Lo que no funciona

- **Pilas abstractas** de placas flotando como "capas": no se leen como nada. Si necesitas capas,
  que sean cajones, bandejas en un rack o tarjetas en un soporte.
- **Una losa grande y lisa:** pártela en base, carro y piezas; agrega una ranura, tornillos, una regla.
- **Muebles de plano técnico:** líneas guía, globos numerados, cotas y rayados van en la leyenda, no en
  el dibujo.
- **Líneas que terminan en el aire.** Cada línea aterriza en algo.
- **Color por todas partes.** Monocromo con un acento, salvo que el color sea el tema.
- **Texto dentro del dibujo** (máximo una etiqueta grabada; el resto en la leyenda o el subtítulo).
- **Texturas que se cortan a mitad de una superficie** y tuberías que atraviesan otras piezas.

## 3. Cuatro tonos y un acento

| Elemento | Tono |
|---|---|
| Base, patas, piso | bajo |
| Estructura: postes, rieles, marco, carcasa | medio |
| El sujeto que se explica | alto |
| La pieza que hay que mirar **ahora** | acento (una sola) |
| Ranuras, contornos internos, retícula del piso | tenue |

Con la marca Starbots: bajo `#140B24`, medio `#2A1A4A`, alto `#DBACFA`, acento `#A252FA` sobre fondo
`#050307`. Derívalos siempre de `brand.json`.

## 4. Orden del pintor

- Primero la base y luego lo que se apoya en ella.
- En cada nivel, de lo lejano a lo cercano.
- **Partes que envuelven** (un resorte, un marco alrededor de un carro): mitad trasera → pieza interior
  → mitad delantera.
- Si una pieza móvil puede pasar delante y detrás del mismo vecino, parte al vecino o limita el
  recorrido para que el orden no cambie.

## 5. Cámara y composición

- Vista por defecto: azimut 45°, elevación 30°. Gira el azimut (35–60°) para que la cara con el
  mecanismo mire al espectador; sube la elevación para mirar dentro de algo abierto.
- El objeto ocupa el 55–65 % del cuadro, con aire alrededor y lejos de los textos de las esquinas.
- En 9:16 escala el objeto un 110–118 % y recorta con `overflow: hidden` para que las piezas no
  queden diminutas.

```ts
// Proyección isométrica mínima (x, y, z del mundo → píxeles).
// az = azimut, el = elevación (radianes). z hacia arriba; y de pantalla hacia abajo.
const iso = (x: number, y: number, z: number, az = Math.PI / 4, el = Math.PI / 6) => ({
  px: x * Math.cos(az) - y * Math.sin(az),
  py: (x * Math.sin(az) + y * Math.cos(az)) * Math.sin(el) - z * Math.cos(el),
});
```

## 6. Movimiento verdadero, en función del frame

Anatomy anima figuras interactivas con un bucle de tiempo real; en video todo debe ser función del
frame (ver `tecnicas-de-render.md` §1):

- Un carro se desliza y se asienta con `springAt(...)`; un resorte rebota una vez (`springs.bouncy`); una
  aguja gira a la lectura nueva con `ease.inOut`.
- Asentamiento críticamente amortiguado en forma cerrada:
  `x(t) = objetivo + (x0 − objetivo) · (1 + t/τ) · e^(−t/τ)`, con τ = 0.1–0.3 s.
- **Vista explotada:** las piezas se separan en grupos con resortes escalonados (2–3 f entre grupos) y
  vuelven igual. Es el plano firma natural de una figura técnica.
- Los eventos únicos (un destello, un pulso) van dentro de una envolvente que sube y vuelve a cero; nada
  "salta" ni se corta en seco.

## 7. Revisión 1× y 4×

Mira la figura a tamaño real y luego con un still a `--scale=4` sobre la zona densa: a 1× todo parece
bien; a 4× aparecen tuberías que se cruzan, texturas que terminan en el aire y piezas mal ordenadas.
