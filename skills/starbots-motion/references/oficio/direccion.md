# Dirección de movimiento: emoción, capas y coreografía

> **Procedencia.** Síntesis propia en español (edición Starbots), adaptada a Remotion, a partir de
> [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) @ `f9a8a04`
> (MIT © 2025 LottieFiles). Los conceptos (tres pilares, tres capas, arquetipos, reglas de 1/3,
> estructura en cuatro actos) son de LottieFiles; la redacción, las equivalencias en frames y los
> ejemplos con `studio/src/lib/motion.ts` son nuestros. Licencia: `third_party/licenses/LottieFiles-motion-design-skill.txt`.

**Cuándo leerlo:** al escribir el storyboard, antes de elegir springs o easings, y cuando una escena
"se ve plana" o "se ve caótica" y no sabes por qué.

## 1. Decide la emoción antes que la propiedad

Primero la intención, después el `interpolate`. Una tabla de arranque (a 30 fps):

| Emoción | Carácter | Duración típica | Curva en `lib/motion.ts` |
|---|---|---|---|
| Confianza | suave, predecible | 9–12 f | `ease.out`, `springs.smooth` |
| Deleite | rebota, sorprende | 6–9 f | `springs.bouncy` |
| Urgencia | seca, directa | 3–6 f | `ease.out` corto, corte duro |
| Calma | lenta, fluida | 15–30 f | `ease.inOut`, sin rebote |
| Sorpresa | súbita, expansiva | 5–9 f | escala grande + `springs.snappy` |
| Seguridad | decidida | 6–12 f | `ease.out` fuerte |

Escribe la emoción de cada escena en el storyboard (una palabra). Si dos escenas seguidas tienen la
misma emoción y la misma curva, una sobra o le falta contraste.

## 2. Tres capas de movimiento

| Capa | Qué es | Amplitud |
|---|---|---|
| Primaria | lo que el ojo debe seguir | 100 % |
| Secundaria | lo que acompaña (sombra, etiqueta, hermanos) | 30–50 % |
| Ambiente | vida de fondo (`Background`, brillos, deriva) | 10–20 % |

- La secundaria arranca 2–3 frames después que la primaria y con otra curva.
- La capa ambiente es continua y lenta; nunca compite.
- Solo primaria = se ve plano. Las tres juntas = se ve "hecho a mano".

## 3. Arquetipos de personalidad

| Arquetipo | Duración | Rebote | Trayectorias | Para |
|---|---|---|---|---|
| Juguetón | corta (5–9 f) | 10–20 % | arcos | redes, onboarding, celebraciones |
| Premium | larga (10–18 f) | 0 % | curvas suaves, parallax leve | lujo, finanzas, SaaS premium, portafolio |
| Corporativo | media (6–12 f) | 0–3 % | rectas | dashboards, B2B, salud, banca |
| Enérgico | muy corta (3–8 f) | 15–30 % | diagonales, desplazamientos grandes | deportes, música, eventos, marketing |

Mapa rápido con los tonos de `tones.md`: `chaotic` ≈ enérgico, `polished`/`editorial` ≈ premium,
`default`/`app-store` ≈ corporativo con un toque juguetón. Elige uno y sé consistente: la misma
interacción usa siempre el mismo movimiento.

## 4. Coreografía

- **El héroe primero.** El elemento principal recibe el desplazamiento mayor y la curva más llamativa;
  todo lo demás es más sutil en todas las dimensiones.
- **Un solo origen.** Todo entra desde la misma dirección o desde un origen común. Direcciones
  mezcladas se leen como caos.
- **Contramovimiento.** Si el héroe entra por la izquierda, el fondo se corre a la derecha un 20–30 %
  de esa velocidad. Si sube, su sombra se abre y se suaviza.
- **Escalonado (stagger).** Mismo easing para todos; solo cambia el inicio. Patrones: orden de lectura
  (listas), centro-afuera (héroes), ola (barras de datos), inverso (salidas). Total del escalonado ≤ 15 f.

### Reglas de 1/3

1. **Distancia:** nada recorre más de 1/3 de la pantalla sin un punto intermedio (cambio de dirección,
   de velocidad o un arco).
2. **Densidad:** con 3 o más elementos animados, como máximo 1/3 se mueve a la vez. El primero ya se
   asentó cuando entra el tercero.

### Presupuesto de atención

Un momento héroe por escena. Máximo 2–3 elementos en movimiento activo a la vez (la capa ambiente no
cuenta).

## 5. Estructura en cuatro actos (dentro de cada animación)

| Acto | Porción | Qué pasa |
|---|---|---|
| Anticipación | 10–20 % | un pequeño gesto contrario, se atenúa el contexto |
| Acción | 30–50 % | el movimiento que comunica |
| Reacción | 10–20 % | sombras y hermanos reaccionan 2–4 f después |
| Resolución | 20–30 % | se asienta, respira 3–6 f antes de lo siguiente |

En piezas muy cortas (< 6 f) sáltate anticipación y reacción. Patrón "revelación": tensión (escala
0.95, contexto atenuado) → emerge (escala 1) → el entorno se acomoda → quieto.

## 6. Duraciones de referencia (convertidas a 30 fps)

| Elemento | Duración |
|---|---|
| Micro-feedback, ticks | 3–4 f |
| Ícono, chip | 5–8 f |
| Tarjeta que entra o sale | 6–11 f |
| Panel o modal | 9–12 f |
| Cambio de escena | 12–18 f |
| Revelación dramática | 18–36 f |
| Ambiente | 60–600 f (loop) |

- La salida dura el 65–75 % de la entrada.
- Más distancia, más tiempo: 100 px = ×1.0; 300 px = ×1.5; pantalla completa = ×1.8–2.0.
- Entradas con `ease.out`, salidas con `ease.in`, movimiento en pantalla con `ease.inOut`, rotaciones y
  barras de progreso lineales.

## 7. Lista de control antes del render

- [ ] Cada escena tiene una emoción escrita y un solo momento héroe.
- [ ] Se distinguen primaria, secundaria y ambiente.
- [ ] Ningún desplazamiento > 1/3 de pantalla sin punto intermedio.
- [ ] Nada de easing lineal en movimientos espaciales.
- [ ] Entrada ≥ salida; escalonado total ≤ 15 f.
- [ ] Los cambios importantes no son solo de opacidad (también escala, posición o color).
- [ ] Se entiende a velocidad real, sin cámara lenta, y sigue gustando a la décima vista.
