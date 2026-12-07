# Paleta de color — Clínica

Dirección visual: cuidado sereno y cercano, con una base cálida y una identidad médica reconocible. El verde petróleo aporta confianza; el marfil reduce el contraste clínico frío; el coral reserva la energía para acciones importantes.

| Token | Hex | Uso |
|---|---|---|
| Verde petróleo | `#174F4A` | Marca, navegación activa y acciones principales |
| Verde profundo | `#103B38` | Hover, encabezados y contraste fuerte |
| Menta | `#DDEFE9` | Selecciones, fondos suaves y estados positivos |
| Marfil | `#F7F6F1` | Fondo general |
| Blanco cálido | `#FFFEFB` | Tarjetas, formularios y superficies |
| Tinta | `#243431` | Texto principal |
| Gris salvia | `#70817B` | Texto secundario, bordes y etiquetas |
| Coral | `#E98268` | CTA de reserva y acento de marca |
| Coral suave | `#FCE8E0` | Avisos suaves y selección coral |
| Ámbar | `#A66B18` | Atención y estados pendientes |
| Rojo | `#B94B49` | Errores y cancelaciones |

Los colores de estado se usan de forma semántica y siempre acompañados por texto o icono. El coral no sustituye al verde petróleo en acciones secundarias ni se utiliza como color de grandes superficies.

## Tokens CSS

```css
:root {
  --color-brand: #174f4a;
  --color-brand-strong: #103b38;
  --color-mint: #ddefe9;
  --color-page: #f7f6f1;
  --color-surface: #fffefb;
  --color-ink: #243431;
  --color-muted: #70817b;
  --color-accent: #e98268;
  --color-accent-soft: #fce8e0;
  --color-warning: #a66b18;
  --color-danger: #b94b49;
}
```
