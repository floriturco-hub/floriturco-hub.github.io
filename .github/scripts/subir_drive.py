"""Sube a Google Drive lo que haya en la carpeta videos/ del repo.

Cada subcarpeta de videos/ es un tema y se vuelve una carpeta dentro de la
carpeta de Drive GDRIVE_FOLDER_ID (si ya existe, se reutiliza):

  videos/gatos negros/gatos negros.mp4.txt  -> video en base64, se decodifica y sube como "gatos negros.mp4"
  videos/gatos negros/gatos negros.txt      -> texto normal, se sube tal cual
  videos/gatos negros/otro.mp4              -> video normal, se sube tal cual

Un archivo suelto en videos/ (sin subcarpeta) usa su nombre como tema.

Usa solo la libreria estandar de Python. Credenciales en las variables de
entorno GDRIVE_CLIENT_ID, GDRIVE_CLIENT_SECRET, GDRIVE_REFRESH_TOKEN y
GDRIVE_FOLDER_ID (secretos del repo).
"""
import base64
import json
import mimetypes
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from collections import defaultdict
from pathlib import Path

CARPETA = Path("videos")
EXT_VIDEO = {".mp4", ".mov", ".webm", ".mkv", ".avi", ".m4v"}
TIPO_CARPETA = "application/vnd.google-apps.folder"
API = "https://www.googleapis.com/drive/v3/files"


def http(req):
    try:
        with urllib.request.urlopen(req) as r:
            return dict(r.headers), r.read()
    except urllib.error.HTTPError as e:
        cuerpo = e.read().decode("utf-8", "replace")
        sys.exit(f"Error HTTP {e.code} en {req.full_url}:\n{cuerpo}")


def access_token():
    datos = urllib.parse.urlencode({
        "client_id": os.environ["GDRIVE_CLIENT_ID"],
        "client_secret": os.environ["GDRIVE_CLIENT_SECRET"],
        "refresh_token": os.environ["GDRIVE_REFRESH_TOKEN"],
        "grant_type": "refresh_token",
    }).encode()
    _, cuerpo = http(urllib.request.Request("https://oauth2.googleapis.com/token", data=datos))
    return json.loads(cuerpo)["access_token"]


def carpeta_tema(token, nombre, padre):
    """Devuelve el id de la carpeta `nombre` dentro de `padre`; la crea si no existe."""
    nombre_q = nombre.replace("\\", "\\\\").replace("'", "\\'")
    q = (f"name = '{nombre_q}' and mimeType = '{TIPO_CARPETA}' "
         f"and '{padre}' in parents and trashed = false")
    url = API + "?" + urllib.parse.urlencode({
        "q": q, "fields": "files(id,name)",
        "supportsAllDrives": "true", "includeItemsFromAllDrives": "true",
    })
    _, cuerpo = http(urllib.request.Request(url, headers={"Authorization": f"Bearer {token}"}))
    encontradas = json.loads(cuerpo).get("files", [])
    if encontradas:
        print(f"Carpeta existente: {nombre}")
        return encontradas[0]["id"]
    meta = json.dumps({"name": nombre, "mimeType": TIPO_CARPETA, "parents": [padre]}).encode()
    req = urllib.request.Request(
        API + "?supportsAllDrives=true", data=meta, method="POST",
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
    )
    _, cuerpo = http(req)
    print(f"Carpeta creada: {nombre}")
    return json.loads(cuerpo)["id"]


def subir(token, nombre, contenido: bytes, padre):
    mime = mimetypes.guess_type(nombre)[0] or "application/octet-stream"
    if nombre.lower().endswith(".txt"):
        mime = "text/plain"
    meta = json.dumps({"name": nombre, "parents": [padre]}).encode()
    req = urllib.request.Request(
        "https://www.googleapis.com/upload/drive/v3/files"
        "?uploadType=resumable&supportsAllDrives=true",
        data=meta, method="POST",
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json; charset=UTF-8",
            "X-Upload-Content-Type": mime,
        },
    )
    cab, _ = http(req)
    url_subida = cab.get("Location") or cab.get("location")
    req = urllib.request.Request(
        url_subida, data=contenido, method="PUT",
        headers={"Content-Type": mime, "Content-Length": str(len(contenido))},
    )
    _, cuerpo = http(req)
    print(f"  Subido: {nombre} ({len(contenido) / 1e6:.2f} MB) -> id {json.loads(cuerpo)['id']}")


def es_video_base64(p: Path):
    """'x.mp4.txt' es un video en base64; 'x.txt' es texto normal."""
    return p.suffix.lower() == ".txt" and Path(p.stem).suffix.lower() in EXT_VIDEO


def decodificar(p: Path) -> bytes:
    texto = p.read_text().strip()
    if texto.startswith("data:") and "," in texto:
        texto = texto.split(",", 1)[1]
    return base64.b64decode("".join(texto.split()))


def preparar(p: Path):
    """Devuelve (nombre_en_drive, bytes) o None si el archivo no se sube."""
    ext = p.suffix.lower()
    if es_video_base64(p):
        return p.stem, decodificar(p)          # "gatos negros.mp4.txt" -> "gatos negros.mp4"
    if ext == ".txt" or ext in EXT_VIDEO:
        return p.name, p.read_bytes()
    return None


def main():
    temas = defaultdict(list)
    for p in sorted(CARPETA.rglob("*")):
        if not p.is_file() or p.name == ".gitkeep":
            continue
        rel = p.relative_to(CARPETA)
        if len(rel.parts) > 1:
            tema = rel.parts[0]
        else:
            tema = p.name.split(".")[0]        # suelto: "gatos negros.mp4.txt" -> "gatos negros"
        temas[tema].append(p)

    if not temas:
        print("No hay nada en videos/. Nada que subir.")
        return

    token = access_token()
    raiz = os.environ["GDRIVE_FOLDER_ID"]
    for tema, archivos in temas.items():
        id_carpeta = carpeta_tema(token, tema, raiz)
        for p in archivos:
            listo = preparar(p)
            if listo is None:
                print(f"  Ignorado (tipo no soportado): {p.name}")
                continue
            subir(token, *listo, id_carpeta)


if __name__ == "__main__":
    main()
