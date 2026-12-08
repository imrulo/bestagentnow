# BestAgent.Now · kit del piloto de noviembre

Base: [`529f78d`](https://github.com/imrulo/bestagentnow/commit/529f78ddfa7911fea66627c8d977e29cd1cd340d),
producción `dpl_6SH91tdFmRtAofFxvBSunjMAKCwh`, Next `15.5.19` en lock y log de Vercel.
Objetivo: [Next 15.5.29](https://www.npmjs.com/package/next/v/15.5.29), publicado el 3 de noviembre de 2026.
Se conserva npm con `package-lock.json`; no cambia la UI, el enlace de contacto externo ni los metadatos.

## Reproducir en un checkout limpio

```sh
npm ci
npm run check:versions
npm test
npm run lint
npm run typecheck
npm run build
npx --no-install playwright install --with-deps chromium
npm run test:smoke
```

El guard comprueba el lock completo y los paquetes instalados de Next, su configuración de ESLint,
plugin, entorno y binarios SWC. Solo permite versiones estables 15.5 desde el parche 29 y alineadas.
Los binarios opcionales de otras plataformas se verifican en el lock. Los tests del guard incluyen
un downgrade, un prerelease, otra línea y una copia anidada. CI ejecuta el mismo kit en cada push y PR.

## Verificar staging y conservar la referencia de producción

1. Seleccionar el despliegue **Preview** de `imrulo/bestagentnow` para el SHA exacto de la rama.
   Comprobar `READY`, SHA y versión detectada en el log; no usar el alias de producción como staging.
2. Ejecutar contra la URL inmutable (si la Preview es privada, usar una sesión autorizada de Playwright
   mediante `PLAYWRIGHT_STORAGE_STATE`, guardada fuera del repo):
   ```sh
   PREVIEW_URL='https://<deployment>.vercel.app' npm run test:smoke
   ```
   Se prueba portada → oportunidad → destino de contacto y la interacción del FAQ en escritorio y móvil.
   El navegador permite solo GET/HEAD del mismo origen; se inspecciona el enlace sin abrir WhatsApp.
3. Anotar SHA, URL, build y resultados del piloto. Comprobar que `bestagentnow.vercel.app` sigue en
   el deployment base. Si falla el piloto, conservar producción y corregir la rama; no promocionar.

El umbral del guard corresponde a noviembre. No certifica otros avisos ni cierra diciembre.
Si se modifican la UI o los metadatos, comparar también Lighthouse entre base y candidato.
