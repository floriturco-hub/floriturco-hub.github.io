#!/usr/bin/env python3
"""Sube a Google Drive los videos de Frecuencia Cero (sustituye a Make).

Para cada nombre recibido sube ohm-video/<nombre>.mp4 y, si existe,
ohm-video/drive/<nombre>.txt a la subcarpeta FrecuenciaCero/<nombre>
(la crea si no existe; si el archivo ya estaba, lo reemplaza).

Autenticación OAuth del propio usuario (una cuenta de servicio no tiene
cuota en "Mi unidad"). Variables de entorno (secretos de GitHub):
  GDRIVE_CLIENT_ID, GDRIVE_CLIENT_SECRET, GDRIVE_REFRESH_TOKEN
  GDRIVE_FOLDER_ID (opcional; por defecto la carpeta FrecuenciaCero)
Uso: python scripts/subir_drive.py cobre-verde [otro-video ...]
     python scripts/subir_drive.py --publicados cobre-verde rec-cocina ...
       (mueve la subcarpeta a FrecuenciaCero/Publicados, o a Recopilaciones/Publicados si es rec-*)

Recopilaciones largas (nombres que empiezan por «rec-»): sube ohm-video/recopilaciones/<id>.mp4,
<id>-miniatura.jpg y <id>.txt a Recopilaciones/<id>, carpeta hermana de FrecuenciaCero (se crea si
no existe). Nunca dentro de FrecuenciaCero: Make las publicaría como Shorts.
"""
import json, os, sys, urllib.parse, urllib.request, uuid

CARPETA = os.environ.get("GDRIVE_FOLDER_ID") or "1GQM8y3XHjGsG35J5BAyWlHWJF4J3lYM4"
PUBLICADOS = "14sEl-T8PGei3jpmDlWfhlC-kq9_ML5Hk"  # FrecuenciaCero/Publicados
API = "https://www.googleapis.com/drive/v3/files"
SUBIDA = "https://www.googleapis.com/upload/drive/v3/files"


def peticion(url, metodo="GET", datos=None, cabeceras=None, token=None):
    cab = dict(cabeceras or {})
    if token:
        cab["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, data=datos, method=metodo, headers=cab)
    try:
        with urllib.request.urlopen(req) as r:
            cuerpo = r.read()
            return json.loads(cuerpo) if cuerpo else {}
    except urllib.error.HTTPError as e:
        # muestra el motivo de Google (p. ej. storageQuotaExceeded) antes de fallar
        print(f"  ERROR {e.code} en {metodo}: {e.read().decode(errors='replace')[:600]}")
        raise


def token_acceso():
    datos = urllib.parse.urlencode({
        "client_id": os.environ["GDRIVE_CLIENT_ID"],
        "client_secret": os.environ["GDRIVE_CLIENT_SECRET"],
        "refresh_token": os.environ["GDRIVE_REFRESH_TOKEN"],
        "grant_type": "refresh_token",
    }).encode()
    return peticion("https://oauth2.googleapis.com/token", "POST", datos,
                    {"Content-Type": "application/x-www-form-urlencoded"})["access_token"]


def buscar(token, nombre, padre, carpeta=False):
    q = f"name = '{nombre}' and '{padre}' in parents and trashed = false"
    if carpeta:
        q += " and mimeType = 'application/vnd.google-apps.folder'"
    url = API + "?" + urllib.parse.urlencode({"q": q, "fields": "files(id,name)"})
    return peticion(url, token=token).get("files", [])


def subcarpeta(token, nombre, padre=CARPETA):
    hay = buscar(token, nombre, padre, carpeta=True)
    if hay:
        return hay[0]["id"]
    meta = json.dumps({"name": nombre, "mimeType": "application/vnd.google-apps.folder",
                       "parents": [padre]}).encode()
    return peticion(API, "POST", meta, {"Content-Type": "application/json"}, token)["id"]


def carpeta_recopilaciones(token):
    """«Recopilaciones», junto a FrecuenciaCero (mismo padre)."""
    padres = peticion(f"{API}/{CARPETA}?fields=parents", token=token).get("parents") or ["root"]
    return subcarpeta(token, "Recopilaciones", padres[0])


def subir_recopilacion(token, n, raiz):
    base = f"ohm-video/recopilaciones/{n}"
    if not os.path.exists(f"{base}.mp4"):
        print(f"[{n}] no existe {base}.mp4, se omite")
        return
    print(f"[{n}] (recopilación)")
    padre = subcarpeta(token, n, raiz)
    if os.path.exists(f"{base}.txt"):
        subir(token, f"{base}.txt", padre, "text/plain")
    if os.path.exists(f"{base}-miniatura.jpg"):
        subir(token, f"{base}-miniatura.jpg", padre, "image/jpeg")
    subir(token, f"{base}.mp4", padre, "video/mp4")


def subir(token, ruta, padre, tipo):
    nombre = os.path.basename(ruta)
    for viejo in buscar(token, nombre, padre):
        peticion(f"{API}/{viejo['id']}", "DELETE", token=token)
    # subida reanudable: sirve para archivos grandes
    meta = json.dumps({"name": nombre, "parents": [padre]}).encode()
    req = urllib.request.Request(f"{SUBIDA}?uploadType=resumable", data=meta, method="POST",
                                 headers={"Authorization": f"Bearer {token}",
                                          "Content-Type": "application/json; charset=UTF-8",
                                          "X-Upload-Content-Type": tipo})
    with urllib.request.urlopen(req) as r:
        destino = r.headers["Location"]
    with open(ruta, "rb") as f:
        datos = f.read()
    res = peticion(destino, "PUT", datos, {"Content-Type": tipo, "Content-Length": str(len(datos))})
    print(f"  subido {nombre} ({len(datos)} bytes) -> {res.get('id')}")


def mover_a_publicados(nombres):
    token = token_acceso()
    raiz_rec = None
    for n in nombres:
        if n.startswith("rec-"):
            raiz_rec = raiz_rec or carpeta_recopilaciones(token)
            padre, destino = raiz_rec, subcarpeta(token, "Publicados", raiz_rec)
        else:
            padre, destino = CARPETA, PUBLICADOS
        hay = buscar(token, n, padre, carpeta=True)
        if not hay:
            print(f"[{n}] no está en la carpeta de origen (¿ya movida?), se omite")
            continue
        q = urllib.parse.urlencode({"addParents": destino, "removeParents": padre, "fields": "id,parents"})
        peticion(f"{API}/{hay[0]['id']}?{q}", "PATCH", b"{}", {"Content-Type": "application/json"}, token)
        print(f"  movido {n} a Publicados")


def main(nombres):
    token = token_acceso()
    raiz_rec = None
    for n in nombres:
        if n.startswith("rec-"):
            raiz_rec = raiz_rec or carpeta_recopilaciones(token)
            subir_recopilacion(token, n, raiz_rec)
            continue
        mp4 = f"ohm-video/{n}.mp4"
        if not os.path.exists(mp4):
            print(f"[{n}] no existe {mp4}, se omite")
            continue
        print(f"[{n}]")
        padre = subcarpeta(token, n)
        txt = f"ohm-video/drive/{n}.txt"
        if os.path.exists(txt):
            subir(token, txt, padre, "text/plain")
        else:
            print(f"  aviso: falta {txt} (título y descripción)")
        subir(token, mp4, padre, "video/mp4")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    if sys.argv[1] == "--publicados":
        mover_a_publicados(sys.argv[2:])
    else:
        main(sys.argv[1:])
