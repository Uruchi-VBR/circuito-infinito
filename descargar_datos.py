#!/usr/bin/env python3
"""Prepara la carpeta que se publica: la web y una copia de los datos.

Lee el indice de la fuente, descarga cada catalogo y comprueba su md5.
Si algo falla termina con error y no se publica: la web sigue con la copia anterior.
"""
import concurrent.futures, datetime, hashlib, json, os, pathlib, shutil, sys, time
import urllib.parse, urllib.request

ORIGEN = os.environ.get("ORIGEN", "https://files.data-ark.dev/wh40k-11e/")
PAGINA = os.environ.get("PAGINA", "").rstrip("/")        # direccion ya publicada
SOLO_SI_CAMBIA = os.environ.get("SOLO_SI_CAMBIA") == "true"
SITIO = pathlib.Path(os.environ.get("SITIO", "sitio"))


def bajar(url, intentos=4):
    for n in range(intentos):
        try:
            q = urllib.request.Request(url, headers={"User-Agent": "calculadora-40k (GitHub Pages)", "Cache-Control": "no-cache"})
            with urllib.request.urlopen(q, timeout=90) as r:
                return r.read()
        except OSError:
            if n == intentos - 1:
                raise
            time.sleep(3 * (n + 1))


def aviso(publicar):
    salida = os.environ.get("GITHUB_OUTPUT")
    if salida:
        with open(salida, "a") as f:
            f.write(f"publicar={'true' if publicar else 'false'}\n")


def catalogo(f):
    nombre = f["path"]
    if "/" in nombre or "\\" in nombre or not nombre.endswith(".json"):
        raise ValueError(f"nombre de archivo no valido: {nombre!r}")
    datos = bajar(ORIGEN + urllib.parse.quote(nombre))
    if hashlib.md5(datos).hexdigest() != f["md5"]:
        raise ValueError(f"{nombre}: el md5 no coincide (la fuente puede estar actualizandose)")
    (SITIO / "wh40k-11e" / nombre).write_bytes(datos)
    return len(datos)


def main():
    indice = json.loads(bajar(ORIGEN + "index.json"))
    if SOLO_SI_CAMBIA and PAGINA:
        try:
            actual = json.loads(bajar(f"{PAGINA}/wh40k-11e/index.json?t={int(time.time())}", 1))
            if actual.get("version") == indice["version"] and actual.get("files") == indice["files"]:
                print("Sin cambios en la fuente:", indice["version"])
                return aviso(False)
        except (OSError, ValueError):
            pass  # aun no hay nada publicado
    shutil.rmtree(SITIO, ignore_errors=True)
    (SITIO / "wh40k-11e").mkdir(parents=True)
    with concurrent.futures.ThreadPoolExecutor(4) as grupo:
        total = sum(grupo.map(catalogo, indice["files"]))
    indice["copia"] = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    (SITIO / "wh40k-11e" / "index.json").write_text(json.dumps(indice, ensure_ascii=False), encoding="utf-8")
    for f in ("index.html", "tarjetas.js", "mesa.html", "nucleo.js", "pdf.mjs", "pdf.worker.mjs"):
        shutil.copy(f, SITIO / f)
    print(f"{len(indice['files'])} catalogos, {total / 1e6:.1f} MB, version {indice['version']}")
    aviso(True)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError) as e:
        sys.exit(f"No se han podido preparar los datos: {e}")
