# Catálogo Comercial — Cabello Salirrosas (`cabellosalirrosas.com`)

Catálogo web interactivo en **Vite + React 19 + TypeScript + Tailwind CSS v4** que organiza las **64 aplicaciones y sistemas comercializables** de Juan Xavier Cabello en **5 líneas de negocio agrupadas por el dolor del cliente**:

1. **Academia Online Preuniversitaria (≥ 18 años con experiencia postulando)** y Escuelas Matrices FFAA/PNP (16 soluciones)
2. **Herramientas Digitales para Docentes Emprendedores y Academias** (17 soluciones)
3. **Matemáticas Universitarias y Laboratorios Visuales STEM** (9 soluciones)
4. **Pymes, Agencias y Ventas con IA** (16 soluciones)
5. **Bienestar, Psicología y Productividad Personal** (6 soluciones)

## Características

- **36+ Demos en vivo enlazadas** (sin exponer repositorios privados).
- **Precios referenciales en Soles (PEN)** + reserva directa por WhatsApp o correo.
- **Cotizador multi-producto** ("Mi Cotización") con cálculo automático de descuento por paquete (15% al combinar 3 o más apps).
- **Modo oscuro y modo claro** para presentaciones en vivo.
- Configurado para despliegue directo en **Cloudflare Pages** (`public/_redirects`, `public/_headers`, `public/CNAME`).

## Personalización rápida

Edita `src/data/catalog.ts`:
- `BRAND_CONFIG.whatsappNumber`: agrega tu número de WhatsApp en formato internacional (ej. `"51999999999"`).
- `PACKS` y `PRODUCTS`: ajusta precios, etiquetas, demos o descripciones en un solo archivo.

## Comandos

```bash
npm install
npm run dev
npm run build
```
