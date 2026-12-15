# Estilo papel recortado (papercut)

> **Procedencia.** Síntesis propia en español (edición Starbots) inspirada en
> [0xS4N4TG/papercut-explainer](https://github.com/0xS4N4TG/papercut-explainer) @ `ff8223a`
> (MIT © 2026 sanat). No incluimos su kit, sus fondos, texturas, música ni código: solo las reglas de
> estética y de oficio, reescritas para el estudio de Remotion de este repo y para el preset
> `studio/presets/papel-recortado.json`. Licencia: `third_party/licenses/0xS4N4TG-papercut-explainer.txt`.

**Cuándo leerlo:** si la persona pide "papel", "recortes", "stop-motion", "manualidad", "diorama" o un
explainer cálido para redes, o si aplicaste el preset `papel-recortado`.

## 1. Todo es papel

- Cada objeto es una pieza de papel: borde de corte levemente irregular, una sombra **dura y corta**
  (luz desde arriba a la izquierda, offset 6–10 px, desenfoque ≤ 4 px) y, si hay textura, grano sutil.
- El sombreado se hace **apilando recortes** (una pieza más oscura debajo, una más clara encima), no
  con degradados digitales. Los únicos degradados permitidos son resplandores suaves de luz.
- Sin contornos de trazo. Sin animaciones CSS.
- Las cosas no flotan sueltas: una tarjeta colgada lleva cinta en las esquinas.

```tsx
// Una pieza de papel con sombra dura (estilo, no kit).
const Recorte: React.FC<{ color: string; w: number; h: number; rot?: number; children?: React.ReactNode }> =
  ({ color, w, h, rot = 0, children }) => (
    <div style={{ width: w, height: h, background: color, borderRadius: 4, transform: `rotate(${rot}deg)`,
                  boxShadow: "6px 8px 0 rgba(34, 28, 24, 0.22)" }}>{children}</div>
  );
```

## 2. Movimiento "en doses" y boil

- **En doses:** las poses cambian cada 2 frames (`const f2 = Math.floor(frame / 2) * 2;`). Da la
  sensación de animación cuadro a cuadro. La cámara sí se mueve en cada frame.
- **Boil:** un temblor mínimo y con semilla (±1 px, ±0.4°) que salta cada 2–4 frames, para que lo quieto
  "respire". Usa `random(\`boil-${id}-${Math.floor(frame / 4)}\`)` de Remotion: semilla por elemento,
  nunca `Math.random()`.
- Entradas con un pequeño rebote (`springs.bouncy`) y **un sonido de contacto** (pop, golpe, sello,
  cinta), no un *whoosh*.

## 3. Cámara sobre un diorama

Un diorama de papel se filma como maqueta: capas a distintas profundidades que se desplazan a
velocidades distintas (parallax), un objeto en primer plano que pasa desenfocado, un zoom rápido
("snap zoom") o un alejamiento que revela el conjunto. Inclinación holandesa (Dutch tilt) solo para "las
cosas salen mal".

Transiciones de papel que encajan: látigo, página que se da vuelta, papel que se rasga, una cinta que
se tira, corte con sello. Una sola transición "de aire" (whoosh) por escena como máximo.

## 4. Tipografía a dos voces

- Voz principal: serif grande y expresiva (en el preset, **Fraunces**) para el titular.
- Voz de apoyo: sans limpia (**Geist**) para datos y subtítulos.
- Anotaciones manuscritas opcionales (p. ej. **Caveat**) como etiquetas de papel arrancado.
- Texto mínimo 24 px en 1080 × 1920. Subtítulos palabra a palabra como etiquetas de papel.

## 5. Zonas seguras en 9:16

- Deja libre de caras y etiquetas clave la franja de subtítulos (≈ y 1420–1580 en 1080 × 1920).
- Nada importante en los 420 px superiores (allí va el titular o banner).
- El frame 0 debe estar **completo y legible**: es la portada que se ve en el perfil.

## 6. Proceso del estilo

1. Guion con una columna vertebral hablada fija (hook → problema → cómo → prueba → cierre).
2. Storyboard con una tabla de cues: cada evento visual atado a una palabra de la narración
   (ver `audio-sync.md` y el `timeline.json` de `engine/voice/`).
3. Cada escena en su propio escenario; dos escenas seguidas no comparten fondo salvo que sea el mismo
   lugar.
4. Revisión con 4–5 stills por escena: frame 0 completo, eventos en su palabra, nada recortado ni sobre
   la franja de subtítulos, todo se lee como papel.
5. Sin cifras en pantalla que no estén en el guion. Sin logos de terceros.
