# Publicación 2026-12-04 — Botones Cotizar y Agendar test drive en el banner de modelos

Aprobado por Carlos en el chat el 2026-12-04 («Sí, publica»).

## Qué se publica
- Rama `feat/banner-cotizar-test-drive`, commit `51bbdfe` (3 archivos: `components/VehicleHero.jsx`, `app/f700/page.jsx`, `app/vehiculos/[model]/page.js`).
- Destino: proyecto Vercel `epifania-ec735ce7/jetour-site`, dominio www.jetourecuador.com. Deploy automático por push a `main` en `CarlosVirues/JetourSite`.

## Pasos
1. (lectura) Deployment actual en producción: `jetour-site-109qoidom-epifania-ec735ce7.vercel.app` (2026-11-23).
2. (escritura, producción) `git merge --no-ff feat/banner-cotizar-test-drive` en `main` y `git push origin main`.
3. (lectura) Esperar el deploy en Ready y verificar en vivo.

Sin cambios de DNS, de variables de entorno ni de base de datos.

## Rollback
- Promover `jetour-site-109qoidom-epifania-ec735ce7.vercel.app` (`vercel promote … --scope epifania-ec735ce7`) o revertir el merge en `main`.

## Riesgos y lo que no se verifica
- La medición en GA4 necesita una etiqueta en GTM para el evento `hero_cta_click`. No está incluida en esta publicación.
- No se envían leads de prueba: el formulario no cambió.
- Los archivos sin seguimiento del repo (`app/api/`, `lib/form-counts.mjs`, `tests/`) no se incluyen.
