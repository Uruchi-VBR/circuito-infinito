#!/usr/bin/env python3
"""Prepara traducciones.json: nombres en español -> nombres oficiales en ingles.

Dos bases independientes, que la web compara entre si:
  oficial    Manual de campo Munitorum de Games Workshop. La misma pagina existe en
             /es/ y en /en/; se emparejan ficha a ficha y solo se aceptan las parejas
             cuyos puntos coinciden en los dos idiomas.
  comunidad  Traduccion de New Recruit (nrdata.org), hecha por jugadores.

Si una base no se puede leer se conserva lo que ya habia publicado de ella.
"""
import datetime, json, os, pathlib, re, sys, time, urllib.request
from bs4 import BeautifulSoup

GW = "https://40k-rules.warhammer-community.com"
NR = ["https://nrdata.org/api/export/BSData~wh40k-11e/es?includePending=1",
      "https://raw.githubusercontent.com/richardsolomou/wh40k-11e-translations/HEAD/data/es.json"]
FACCIONES = """adepta-sororitas adeptus-custodes adeptus-mechanicus aeldari astra-militarum black-templars
blood-angels chaos-daemons chaos-knights chaos-space-marines chaos-titan-legions dark-angels death-guard deathwatch
drukhari emperors-children genestealer-cults grey-knights imperial-agents imperial-knights leagues-of-votann necrons
orks space-marines space-wolves tau-empire thousand-sons titan-legions tyranids world-eaters""".split()
FICHA = "div.flex.flex-col.space-y-1.m-1"
FLECHA = re.compile(r"[▲▼]\s*(?:\([+-]?\d+\)\s*)?")


def bajar(url, intentos=3):
    for n in range(intentos):
        try:
            q = urllib.request.Request(url, headers={"User-Agent": "calculadora-40k (GitHub Pages)"})
            with urllib.request.urlopen(q, timeout=60) as r:
                return r.read().decode("utf-8")
        except OSError:
            if n == intentos - 1:
                raise
            time.sleep(3 * (n + 1))


def limpio(t):
    return re.sub(r"\s+", " ", FLECHA.sub("", t)).strip()


def cifra(t):
    m = re.findall(r"\d[\d.,]*", limpio(t))
    return int(re.sub(r"[.,]", "", m[-1])) if m else None


def montar(html):
    """La pagina llega a trozos (React): se coloca cada trozo en su hueco."""
    d = BeautifulSoup(html, "lxml")
    trozos = {x["id"][2:]: x for x in d.select('div[hidden][id^="S:"]')}
    for _ in range(100):
        cambia = False
        for hueco in d.select("template[id]"):
            x = trozos.get(hueco["id"].split(":")[-1])
            if x is not None and hueco.parent is not None:
                for h in list(x.contents):
                    hueco.insert_before(h.extract())
                hueco.decompose()
                cambia = True
        if not cambia:
            break
    for x in d.select('div[hidden][id^="S:"]'):
        x.decompose()
    return d


def leer(html):
    d = montar(html)
    h1 = d.select_one("h1")
    v = re.search(r"v(\d+\.\d+)", d.get_text(" "))
    fichas = []
    for f in d.select(FICHA):
        if f.find_parent("div", class_="m-1") is not None and f.find_parent("div", class_="m-1") in d.select(FICHA):
            continue
        cab = next((c for c in f.children if getattr(c, "name", None)), None)
        if cab is None:
            continue
        n = cab.select_one("span.text-xl")
        nombre = limpio((n or cab).get_text(" "))
        pd = cab.select_one("span.self-end")
        pd = cifra(pd.get_text()) if pd and re.search(r"\d\s*(DP|PD)", pd.get_text()) else None
        filas = [limpio(li.get_text(" ")) for li in f.select("ul.leaders li")]
        if pd is None:
            fichas.append({"t": "u", "n": nombre, "p": [cifra(x) for x in filas]})
        else:
            mej = []
            for li in f.select("ul.leaders li"):
                s = [limpio(x.get_text(" ")) for x in li.select("span") if not x.select("span")]
                s = [x for x in s if x and not re.fullmatch(r"[. ]+", x)]
                if len(s) >= 2:
                    mej.append((s[0], cifra(s[-1])))
            disp = [limpio(x.get_text(" ")) for x in f.find_all("div", style=True, recursive=False)]
            fichas.append({"t": "d", "n": nombre, "p": [pd] + [p for _, p in mej], "m": [m for m, _ in mej], "disp": [x for x in disp if x]})
    return limpio(h1.get_text(" ")) if h1 else "", v and v.group(1), fichas


def oficial():
    portada = bajar(GW + "/en")
    rutas = sorted(set(re.findall(r'/en/([a-z0-9-]+)(?=["\\?#])', portada)) - {"updates", "core-rules"})
    if len(rutas) < 20:
        rutas = FACCIONES
    pares, avisos, version = [], [], None
    for r in rutas:
        try:
            n1, v1, en = leer(bajar(f"{GW}/en/{r}"))
            n2, v2, es = leer(bajar(f"{GW}/es/{r}"))
        except OSError as e:
            avisos.append(f"{r}: {e}")
            continue
        if not en:
            avisos.append(f"{r}: sin fichas")
            continue
        version = v1 or version
        if n1 and n2:
            pares.append([n2, n1, "faccion", r])
        for t in "ud":
            a, b = [x for x in en if x["t"] == t], [x for x in es if x["t"] == t]
            if len(a) != len(b):
                avisos.append(f"{r}: {len(a)} fichas en ingles y {len(b)} en español ({t})")
                continue
            for x, y in zip(a, b):
                if x["p"] != y["p"]:
                    avisos.append(f"{r}: {y['n']} / {x['n']}: puntos distintos")
                    continue
                pares.append([y["n"], x["n"], "unidad" if t == "u" else "destacamento", r])
                if t == "d":
                    pares += [[m2, m1, "mejora", r, p] for m2, m1, p in zip(y["m"], x["m"], x["p"][1:])]
                    if len(x["disp"]) == len(y["disp"]):
                        pares += [[d2, d1, "disposicion", ""] for d2, d1 in zip(y["disp"], x["disp"])]
        time.sleep(0.4)
    unicos = list({json.dumps(p, ensure_ascii=False): p for p in pares}.values())
    if len(unicos) < 500:
        raise ValueError(f"solo {len(unicos)} nombres; avisos: {avisos[:5]}")
    return {"version": version, "fecha": hoy(), "pares": unicos, "avisos": avisos}


def comunidad():
    for i, url in enumerate(NR):
        try:
            d = json.loads(bajar(url, 2))
            pares = [[v.strip(), k.strip()] for k, v in d.items() if isinstance(v, str) and v.strip() and len(k) < 90]
            if len(pares) < 500:
                raise ValueError("faltan datos")
            return {"origen": ["nrdata.org", "copia en GitHub"][i], "fecha": hoy(), "pares": pares}
        except (OSError, ValueError) as e:
            print("Aviso, comunidad:", url, e)
    raise ValueError("sin acceso a la traduccion de la comunidad")


def hoy():
    return datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")


def main(destino):
    previo = {}
    for url in filter(None, os.environ.get("PREVIO", "").split()):
        try:
            previo = json.loads(bajar(url, 1))
            break
        except (OSError, ValueError):
            pass
    res = {}
    for nombre, f in (("oficial", oficial), ("comunidad", comunidad)):
        try:
            res[nombre] = f()
        except Exception as e:  # una base caida no debe impedir publicar la web
            print(f"Aviso, {nombre}: {e!r}")
            res[nombre] = previo.get(nombre)
        x = res[nombre]
        print(nombre, "->", x and (len(x["pares"]), x["fecha"], x.get("version"), x.get("avisos")))
    pathlib.Path(destino).write_text(json.dumps(res, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main(sys.argv[1])
