# Resultado publicación 2026-12-04 — Botones del banner de modelos

| Check | Resultado | Evidencia |
|---|---|---|
| Deploy en Ready | pasa | `jetour-site-iyfbev3tr-epifania-ec735ce7.vercel.app`, Production, Ready |
| Dominio sirve el deploy nuevo | pasa | `vercel inspect www.jetourecuador.com` → `jetour-site-iyfbev3tr` |
| 11 páginas de modelo con los dos botones | pasa | curl en vivo: x50, x70-sport, x70-plus, dashing, dashing-phev, t1, t1-phev, t2, t2-phev, g700, f700 → 200 y 1 botón cada una, mensaje con el modelo correcto |
| Landings de campaña y home sin cambios | pasa | /aeropuerto, /mall-del-alto y / → 200, 0 botones |
| Cotizar baja al formulario | pasa | /vehiculos/g700 en el navegador: el formulario queda arriba (top 0) tras el clic |
| Clic llega al dataLayer de GTM | pasa | `hero_cta_click` {cta: cotizar, model: G700} con `gtm.uniqueEventId` |
| Errores de consola | pasa | 0 errores en /vehiculos/g700 |
| Vista en celular | pasa (local) | 375×812 en /vehiculos/t1-phev antes de publicar: botones apilados, sin tapar los datos del banner |
| Etiqueta GA4 en GTM para `hero_cta_click` | omitido | No está en el repo; hay que crearla en GTM-T8V9MML2 |
| Lead de prueba | omitido | El formulario no cambió |

## Hoja de entrega
- Producción: https://www.jetourecuador.com, en el proyecto Vercel `epifania-ec735ce7/jetour-site`, con deploy automático desde `main` de `CarlosVirues/JetourSite`.
- Merge `a58333b` (feature `51bbdfe`).
- Rollback: `vercel promote https://jetour-site-109qoidom-epifania-ec735ce7.vercel.app --scope epifania-ec735ce7` o revertir `a58333b`.
- Pendiente: etiqueta GA4 en GTM (evento `hero_cta_click`, parámetros `cta` y `model`).
