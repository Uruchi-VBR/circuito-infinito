# El Circuito Infinito · Herramientas 40K

Web para Warhammer 40.000 (11ª edición) con cuatro pestañas:

1. **Traductor**: pasa listas de la app oficial del español al inglés oficial. Lo que no conoce lo deja en español y lo avisa; si las bases no coinciden, muestra las opciones.
2. **Listas**: crear, importar, guardar y exportar listas.
3. **Calculadora**: simulador de combates.
4. **Tarjetas**: imagen de presentación de una lista.

## Datos

GitHub Actions (`publicar.yml`) prepara una copia junto a la web y otra en la rama `datos`:

- Catálogos de `files.data-ark.dev/wh40k-11e` (`descargar_datos.py`).
- `traducciones.json` (`traducciones.py`): nombres del Manual de campo Munitorum de Games Workshop en español e inglés, y la traducción de la comunidad de New Recruit.

## Archivos

- `index.html`: la web. `tarjetas.js`: el generador de tarjetas, que se carga al abrir su pestaña.

Herramienta de aficionados, sin relación con Games Workshop.
