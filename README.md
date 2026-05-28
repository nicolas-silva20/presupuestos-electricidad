# Generador de presupuestos

Aplicación web para armar presupuestos, calcular totales (descuento e IVA) y exportar a PDF.

## Tecnologías

- React
- Vite
- Tailwind CSS
- React Hook Form
- @react-pdf/renderer

## Requisitos

- Node.js 18+ (recomendado)

## Ejecución

Instalación:

- `npm install`

Desarrollo:

- `npm run dev`

Build:

- `npm run build`

Preview:

- `npm run preview`

## Configuración

Los datos se configuran mediante variables `VITE_*` (archivo `.env.local` en desarrollo o variables de entorno en el hosting).

Copiar `.env.example` a `.env.local` y completar lo necesario.

Variables:

- `VITE_COMPANY_NAME`
- `VITE_COMPANY_ADDRESS`
- `VITE_COMPANY_CUIT`
- `VITE_COMPANY_PHONE`
- `VITE_COMPANY_EMAIL`
- `VITE_COMPANY_SERVICES`

### Branding (opcional)

Para mantener el repositorio libre de activos sensibles, el membrete y la firma se cargan por URL:

- `VITE_BRANDING_MEMBRETE_URL`
- `VITE_BRANDING_SIGNATURE_URL`
- `VITE_BRANDING_SIGNATURE_NAME`

Si no se configuran, se usan encabezados genéricos y el PDF se genera sin firma.
