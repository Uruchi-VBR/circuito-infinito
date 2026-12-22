# Calculadora de combate 40K

Simulador de combates de Warhammer 40.000 (11ª edición). La web se publica en GitHub Pages y una tarea automática copia los datos de `files.data-ark.dev` cada 6 horas.

## Ponerla en marcha

1. Crea un repositorio **público** en GitHub.
2. En **Settings → Pages → Build and deployment → Source**, elige **GitHub Actions**.
3. Sube estos archivos a la rama `main`, con la misma estructura. La carpeta `.github` empieza por punto y puede estar oculta en tu ordenador: comprueba que se ha subido.
4. En la pestaña **Actions**, espera a que «Publicar web y datos» termine en verde. La web queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

Si subiste los archivos antes del paso 2, la primera ejecución falla. Entra en **Actions → Publicar web y datos → Run workflow** y vuelve a lanzarla.

## Listas

En **Listas** puedes crear una lista o importar la que exporta como texto la app de Warhammer 40,000 (en cualquier idioma), con sus personajes unidos, armas y mejoras. Luego eliges de ahí quién ataca y quién defiende. Se guardan en el navegador de cada dispositivo.

## Actualizar los datos

- **Automático:** cada 6 horas se mira si la fuente ha cambiado y, si es así, se publica la copia nueva.
- **Al momento:** **Actions → Publicar web y datos → Run workflow**.
- El botón **Actualizar datos** de la web carga la última copia publicada sin borrar lo que tengas seleccionado.

GitHub desactiva las tareas programadas de un repositorio público tras 60 días sin actividad. Si ocurre, se reactivan desde la pestaña Actions.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La web completa |
| Rama `datos` | Copia de reserva de los datos; la crea la tarea y la web la usa si falta la principal |
| `descargar_datos.py` | Copia los datos y comprueba que llegan íntegros |
| `.github/workflows/publicar.yml` | Tarea que descarga y publica |

Herramienta de aficionado, sin relación con Games Workshop. Datos de la comunidad BSData.
