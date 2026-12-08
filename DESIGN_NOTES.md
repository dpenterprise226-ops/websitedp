# DESIGN_NOTES.md — Análisis de Referencia (Spiinoff) y Adaptación a DP INTECH

> **Nota:** La inspección en vivo vía Chrome DevTools no estuvo disponible porque la depuración remota de Chrome no estaba activa; el análisis se realizó a partir de la grabación de pantalla proporcionada (`Grabación de pantalla 2026-12-08 a la(s) 11.57.07 a. m..mov`) y las especificaciones de referencia de `http://spiinoff.es/`.

---

## 1. Análisis Visual de la Referencia (`spiinoff.es`)

### Tipografía
- **Titulares:** Sans-serif geométrica de alto impacto, peso Bold/ExtraBold (700–800), tracking ligeramente negativo (`-0.02em`), `line-height: 1.05`.
- **Cuerpo:** Sans-serif limpia y legible (400–500), `line-height: 1.6`, tamaño base `16px–18px`.
- **Navegación y etiquetas (eyebrow):** Mayúsculas, tamaño pequeño (`12px–13px`), `letter-spacing: 0.12em–0.15em`.

### Paleta de Colores (Referencia vs. Marca DP INTECH)
| Rol | Referencia (`spiinoff.es`) | Adaptación DP INTECH (`PAleta de colores.png`) |
| :--- | :--- | :--- |
| **Fondo principal** | `#07052A` (Azul noche) | `#05090D` (**Tinta** — casi negro) |
| **Fondo secundario** | `#0D0A3D` | `#0B1218` (Tinta elevada / tarjetas) |
| **Texto principal** | `#FFFFFF` | `#E6F2EF` (**Niebla**) / `#FFFFFF` |
| **Texto secundario** | `rgba(255,255,255,0.7)` | `rgba(230,242,239,0.72)` |
| **Acento primario** | Acento vivo | `#19F0A0` (**Menta**) |
| **Acento secundario** | — | `#0DB9B5` (**Turquesa**) y `#2A6BFF` (**Azul**) |
| **Sección alterna clara** | `#F5F5F7` con texto `#07052A` | `#E6F2EF` (**Niebla**) con texto `#05090D` |
| **Bordes / líneas** | `rgba(255,255,255,0.12)` | `rgba(230,242,239,0.12)` |

### Ritmo, Estructura y Animaciones Observadas
1. **Preloader:** Pantalla completa en fondo oscuro con el logotipo centrado y línea/indicador de progreso (1–1.5s), seguida de una revelación hacia arriba (`translateY` / `clip-path`).
2. **Header:** Fijo, transparente sobre el hero; al hacer scroll adopta fondo translúcido con `backdrop-filter: blur()` y reduce su altura. Enlaces en mayúsculas con subrayado animado de izquierda a derecha.
3. **Hero:** Vídeo/visual a pantalla completa con overlay degradado oscuro, titular H1 revelado por líneas (`overflow: hidden` + `translateY(110%)`), subtítulo y CTA con fade + desplazamiento, e indicador de scroll animado.
4. **Bloques asimétricos y alternancia de ritmo:**
   - Sección introductoria en 2 columnas con icono/botón `+`.
   - Titulares rotundos de alto contraste (*"Esto no se improvisa. Se domina."* → adaptado a DP INTECH).
   - Sección **pinned** (fija) con ScrollTrigger para la filosofía de trabajo en 4 pasos (`01. Escuchamos`, `02. Analizamos`, `03. Desarrollamos`, `04. Impulsamos`).
   - Sección clara (`#E6F2EF`) para el carrusel infinito de logos de clientes (*"Marcas que confían en nosotros"*).
   - CTA final de alto impacto (*"¿Preparado para empezar?"*) + Footer multi-columna.
5. **Reglas técnicas:** `easeOutExpo` (`cubic-bezier(0.16, 1, 0.3, 1)`), animación exclusiva de `transform` y `opacity`, soporte para `prefers-reduced-motion`, limpieza de `ScrollTrigger` al desmontar y Lenis desactivado en dispositivos táctiles si afecta el rendimiento.
