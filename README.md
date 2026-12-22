# El Circuito Infinito · Herramientas 40K

Web para Warhammer 40.000 (11ª edición) con cinco pestañas:

1. **Traductor**: pasa listas al inglés oficial desde español, francés, alemán, italiano, japonés, chino y coreano (portugués y ruso, solo con la traducción de la comunidad). Lo que no conoce lo deja como estaba y lo avisa; si las bases no coinciden, muestra las opciones.
2. **Listas**: crear, importar (TXT, PDF, ROS, ROSZ, JSON, CSV, ZIP), guardar y exportar listas; catálogo con fichas. Incluye cinco listas de ejemplo que se pueden borrar.
3. **Calculadora**: simulador de combates.
4. **Tarjetas**: imagen de presentación de una lista.
5. **Mesa**: mesa táctica con 45 mapas esquemáticos, despliegue, visión, alcances y fases.

## Datos

GitHub Actions (`publicar.yml`) prepara una copia junto a la web y otra en la rama `datos`:

- Catálogos de `files.data-ark.dev/wh40k-11e` (`descargar_datos.py`).
- `traducciones.json`, `traducciones-XX.json` e `idiomas.json` (`traducciones.py`): nombres del Manual de campo Munitorum de Games Workshop en cada idioma, y la traducción de la comunidad de New Recruit.

## Archivos

- `index.html`: la web. `tarjetas.js`: el generador de tarjetas, que se carga al abrir su pestaña.
- `nucleo.js`: lo que comparten la web y la mesa (lectura de archivos, equivalencias de nombres y medidas de peana).
- `mesa.html`: la mesa táctica. `pdf.mjs` y `pdf.worker.mjs`: PDF.js de Mozilla (licencia Apache 2.0), para leer listas y mapas en PDF.

Herramienta de aficionados, sin relación con Games Workshop.
