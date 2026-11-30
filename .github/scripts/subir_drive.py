"""Sube a Google Drive los videos que haya en la carpeta videos/.

- archivo.mp4 (o .mov, .webm, ...)  -> se sube tal cual
- archivo.txt / archivo.mp4.txt     -> se decodifica de base64 a video y se sube

Usa solo la libreria estandar de Python. Lee las credenciales de las
variables de entorno GDRIVE_CLIENT_ID, GDRIVE_CLIENT_SECRET,
GDRIVE_REFRESH_TOKEN y GDRIVE_FOLDER_ID (secretos del repo).
"""
import base64
import json
import mimetypes
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

CARPETA = Path("videos")
EXT_VIDEO = {".mp4", ".mov", ".webm", ".mkv", ".avi", ".m4v"}


def http(req):
    try:
        with urllib.request.urlopen(req) as r:
            return r.status, dict(r.headers), r.read()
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
    req = urllib.request.Request("https://oauth2.googleapis.com/token", data=datos)
    _, _, cuerpo = http(req)
    return json.loads(cuerpo)["access_token"]


def subir(token, ruta: Path):
    mime = mimetypes.guess_type(ruta.name)[0] or "video/mp4"
    meta = json.dumps({
        "name": ruta.name,
        "parents": [os.environ["GDRIVE_FOLDER_ID"]],
    }).encode()
    req = urllib.request.Request(
        "https://www.googleapis.com/upload/drive/v3/files"
        "?uploadType=resumable&supportsAllDrives=true",
        data=meta,
        method="POST",
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json; charset=UTF-8",
            "X-Upload-Content-Type": mime,
        },
    )
    _, cab, _ = http(req)
    url_subida = cab.get("Location") or cab.get("location")
    contenido = ruta.read_bytes()
    req = urllib.request.Request(
        url_subida,
        data=contenido,
        method="PUT",
        headers={"Content-Type": mime, "Content-Length": str(len(contenido))},
    )
    _, _, cuerpo = http(req)
    info = json.loads(cuerpo)
    print(f"Subido: {ruta.name} ({len(contenido) / 1e6:.2f} MB) -> id {info['id']}")


def txt_a_video(txt: Path) -> Path:
    texto = txt.read_text().strip()
    if texto.startswith("data:") and "," in texto:
        texto = texto.split(",", 1)[1]
    datos = base64.b64decode("".join(texto.split()))
    nombre = txt.stem  # "clip.mp4.txt" -> "clip.mp4"; "clip.txt" -> "clip"
    if Path(nombre).suffix.lower() not in EXT_VIDEO:
        nombre += ".mp4"
    salida = Path("/tmp/videos_decodificados") / nombre
    salida.parent.mkdir(parents=True, exist_ok=True)
    salida.write_bytes(datos)
    print(f"Decodificado: {txt.name} -> {nombre}")
    return salida


def main():
    archivos = sorted(p for p in CARPETA.glob("*") if p.is_file() and p.name != ".gitkeep")
    if not archivos:
        print("No hay videos en videos/. Nada que subir.")
        return
    token = access_token()
    for p in archivos:
        ext = p.suffix.lower()
        if ext == ".txt":
            subir(token, txt_a_video(p))
        elif ext in EXT_VIDEO:
            subir(token, p)
        else:
            print(f"Ignorado (tipo no soportado): {p.name}")


if __name__ == "__main__":
    main()
