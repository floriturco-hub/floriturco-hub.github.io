#!/usr/bin/env python3
"""Arma las recopilaciones largas (1920x1080) con los Shorts de ohm-video/*.mp4.

Uso (desde ohm-video/):
  python3 recopilaciones/armar.py <paso> [ids...]
Pasos: paneles, capitulos, remezclar, tts, outro, intro, unir, miniatura, txt, todo
  - capitulos y remezclar usan el audio de out/rec/audio/ (node recopilaciones/audio_shorts.mjs: música a 0,4)
  - tts necesita la clave de ElevenLabs en el archivo que indique ELEVEN_KEY_FILE (nunca en el repo).
Salida: recopilaciones/<id>.mp4, <id>.txt y <id>-miniatura.jpg. Intermedios en out/rec/<id>/.
"""
import json
import os
import re
import subprocess
import sys
import urllib.request

sys.path.insert(0, os.path.dirname(__file__))
from grupos import GRUPOS  # noqa: E402
from meta import META, OUTRO  # noqa: E402

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(RAIZ)
RECORTES = json.load(open("recopilaciones/recortes.json"))
VOZ = "6X3rSPfxjGvtcD9GxQcW"  # Pablo
# Mismos parámetros en todos los segmentos para poder unirlos sin recodificar
VCOD = ["-c:v", "libx264", "-preset", "medium", "-crf", "22", "-tune", "animation", "-profile:v", "high",
        "-level:v", "4.1", "-pix_fmt", "yuv420p", "-r", "30", "-g", "300", "-video_track_timescale", "15360"]
ACOD = ["-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-ac", "2"]


def sh(cmd):
    subprocess.run(cmd, check=True)


def duracion(f):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f],
                         capture_output=True, text=True, check=True).stdout
    return float(out.strip())


TITULOS = json.load(open("recopilaciones/titulos.json"))


def titulo_corto(nombre):
    """Título de capítulo (recopilaciones/titulos.json, sacado de drive/*.txt y guion/*/publicacion.md)."""
    return TITULOS[nombre]


def fin_util(nombre):
    """Segundos útiles del Short: sin el logo final de los vídeos antiguos."""
    return RECORTES.get(nombre, duracion(f"{nombre}.mp4"))


def carpeta(rid):
    d = f"out/rec/{rid}"
    os.makedirs(d, exist_ok=True)
    return d


def props_file(rid, nombre, data):
    p = f"{carpeta(rid)}/{nombre}.json"
    json.dump(data, open(p, "w"), ensure_ascii=False)
    return p


def paneles(rid):
    d = carpeta(rid)
    caps = [titulo_corto(n) for n in GRUPOS[rid]]
    if all(os.path.exists(f"{d}/panel_{i:02d}.jpeg") for i in range(len(caps))):
        return
    p = props_file(rid, "paneles", {"tema": META[rid]["tema"], "capitulos": caps})
    tmp = f"{d}/seq"
    sh(["npx", "remotion", "render", "RecPaneles", tmp, "--sequence", "--image-format=jpeg", "--jpeg-quality=95",
        f"--props={p}", "--log=error"])
    frames = sorted(os.listdir(tmp), key=lambda f: int(re.findall(r"\d+", f)[-1]))
    for i, f in enumerate(frames):
        os.replace(f"{tmp}/{f}", f"{d}/panel_{i:02d}.jpeg")
    os.rmdir(tmp)


def loudnorm_lineal(entrada, extra=""):
    """Filtro loudnorm de dos pasadas (ganancia lineal, sin bombeo) a -14 LUFS."""
    out = subprocess.run(["ffmpeg", "-hide_banner", "-i", entrada, "-vn", "-af",
                          "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    m = json.loads(out[out.rindex("{"):out.rindex("}") + 1])
    return (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
            f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:"
            f"linear=true{extra}")


def audio_capitulo(n):
    """Audio del Short con la música a 0,4 (audio_shorts.mjs), recortado, normalizado y con fundidos."""
    sal = f"out/rec/audio_norm/{n}.wav"
    if os.path.exists(sal):
        return sal
    src = f"out/rec/audio/{n}.wav"
    if not os.path.exists(src):
        raise SystemExit(f"Falta {src}: ejecuta recopilaciones/audio_shorts.mjs")
    os.makedirs("out/rec/audio_norm", exist_ok=True)
    t = fin_util(n)
    cortado = f"out/rec/audio_norm/{n}.cut.wav"
    sh(["ffmpeg", "-v", "error", "-y", "-i", src, "-t", f"{t:.3f}", "-ar", "48000", cortado])
    filtro = loudnorm_lineal(cortado) + f",aresample=48000,afade=t=in:d=0.05,afade=t=out:st={t - 0.25:.3f}:d=0.25"
    sh(["ffmpeg", "-v", "error", "-y", "-i", cortado, "-af", filtro, "-ar", "48000", "-t", f"{t:.3f}", sal])
    os.remove(cortado)
    return sal


def capitulos(rid):
    d = carpeta(rid)
    for i, n in enumerate(GRUPOS[rid]):
        sal = f"{d}/cap_{i:02d}.mp4"
        if os.path.exists(sal):
            continue
        t = fin_util(n)
        wav = audio_capitulo(n)
        filtro = "[1:v]scale=608:1080:flags=lanczos,setsar=1[v];[0:v][v]overlay=656:0,format=yuv420p[o]"
        sh(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-framerate", "30", "-t", f"{t:.3f}",
            "-i", f"{d}/panel_{i:02d}.jpeg", "-t", f"{t:.3f}", "-i", f"{n}.mp4", "-i", wav, "-filter_complex", filtro,
            "-map", "[o]", "-map", "2:a", *VCOD, *ACOD, "-t", f"{t:.3f}", f"{sal}.tmp.mp4"])
        os.replace(f"{sal}.tmp.mp4", sal)
        open(f"{sal}.audio04", "w").close()
        print(rid, i, n, flush=True)


def remezclar(rid):
    """Cambia solo el audio de los capítulos ya codificados (el video se copia tal cual)."""
    d = carpeta(rid)
    for i, n in enumerate(GRUPOS[rid]):
        cap = f"{d}/cap_{i:02d}.mp4"
        marca = f"{cap}.audio04"
        if os.path.exists(marca):
            continue
        wav = audio_capitulo(n)
        sh(["ffmpeg", "-v", "error", "-y", "-i", cap, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
            *ACOD, "-t", f"{duracion(cap):.3f}", "-video_track_timescale", "15360", f"{cap}.tmp.mp4"])
        os.replace(f"{cap}.tmp.mp4", cap)
        open(marca, "w").close()
        print(rid, "remezcla", i, n, flush=True)


def voz(texto, wav):
    if os.path.exists(wav):
        return
    key = open(os.environ["ELEVEN_KEY_FILE"]).read().strip()
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{VOZ}?output_format=mp3_44100_128",
        data=json.dumps({"text": texto, "model_id": "eleven_v4"}).encode(),
        headers={"xi-api-key": key, "Content-Type": "application/json"})
    mp3 = wav[:-4] + ".mp3"
    with urllib.request.urlopen(req) as r:
        open(mp3, "wb").write(r.read())
    # eleven_v4 ignora speed: x1,1 con ffmpeg, como en los Shorts
    sh(["ffmpeg", "-v", "error", "-y", "-i", mp3, "-af", "atempo=1.1", "-ar", "44100", wav])
    os.remove(mp3)


def tts(rid):
    os.makedirs(f"public/audio/rec/{rid}", exist_ok=True)
    voz(META[rid]["intro"], f"public/audio/rec/{rid}/intro.wav")
    print(rid, "intro", round(duracion(f"public/audio/rec/{rid}/intro.wav"), 2), flush=True)


def normalizar(raw, sal):
    sh(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", loudnorm_lineal(raw) + ",aresample=48000", *VCOD, *ACOD,
        f"{sal}.tmp.mp4"])
    os.replace(f"{sal}.tmp.mp4", sal)
    os.remove(raw)


def outro():
    os.makedirs("public/audio/rec", exist_ok=True)
    wav = "public/audio/rec/outro.wav"
    voz(OUTRO, wav)
    sal = "out/rec/outro.mp4"
    if os.path.exists(sal):
        return
    os.makedirs("out/rec", exist_ok=True)
    dur = max(duracion(wav) + 5, 12)
    p = "out/rec/outro.json"
    json.dump({"audio": "audio/rec/outro.wav", "dur": round(dur, 2)}, open(p, "w"))
    sh(["npx", "remotion", "render", "RecOutro", "out/rec/outro-raw.mp4", f"--props={p}", "--log=error"])
    normalizar("out/rec/outro-raw.mp4", sal)


def intro(rid):
    d = carpeta(rid)
    sal = f"{d}/intro.mp4"
    if os.path.exists(sal):
        return
    pub = f"public/rec/{rid}"
    os.makedirs(pub, exist_ok=True)
    clips = []
    for k, n in enumerate(GRUPOS[rid][:5]):
        c = f"{pub}/clip{k}.mp4"
        if not os.path.exists(c):
            sh(["ffmpeg", "-v", "error", "-y", "-ss", "3", "-t", "28", "-i", f"{n}.mp4", "-an", "-vf", "scale=540:960",
                "-c:v", "libx264", "-crf", "20", "-preset", "fast", "-pix_fmt", "yuv420p", c])
        clips.append(f"rec/{rid}/clip{k}.mp4")
    wav = f"public/audio/rec/{rid}/intro.wav"
    dur = duracion(wav) + 1.2
    n = len(GRUPOS[rid])
    p = props_file(rid, "intro", {"tema": META[rid]["tema"], "subtitulo": f"{n} preguntas explicadas con ciencia",
                                   "audio": f"audio/rec/{rid}/intro.wav", "dur": round(dur, 2), "clips": clips})
    sh(["npx", "remotion", "render", "RecIntro", f"{d}/intro-raw.mp4", f"--props={p}", "--log=error"])
    normalizar(f"{d}/intro-raw.mp4", sal)


def unir(rid):
    d = carpeta(rid)
    segs = [f"{d}/intro.mp4"] + [f"{d}/cap_{i:02d}.mp4" for i in range(len(GRUPOS[rid]))] + ["out/rec/outro.mp4"]
    with open(f"{d}/lista.txt", "w") as f:
        for s in segs:
            f.write(f"file '{os.path.abspath(s)}'\n")
    sal = f"recopilaciones/{rid}.mp4"
    sh(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{d}/lista.txt", "-c", "copy",
        "-movflags", "+faststart", sal])
    json.dump([round(duracion(s), 3) for s in segs], open(f"{d}/duraciones.json", "w"))
    print(rid, round(duracion(sal) / 60, 2), "min", round(os.path.getsize(sal) / 1e6, 1), "MB", flush=True)


def colorido(img):
    """Métrica de colorido de Hasler y Süsstrunk sobre la zona de la ilustración."""
    import numpy as np
    from PIL import Image
    a = np.asarray(Image.open(img).convert("RGB"), dtype=float)
    rg = a[..., 0] - a[..., 1]
    yb = 0.5 * (a[..., 0] + a[..., 1]) - a[..., 2]
    return float(np.hypot(rg.std(), yb.std()) + 0.3 * np.hypot(rg.mean(), yb.mean()) + 0.2 * a.mean())


def miniatura(rid):
    """Elige los 3 fotogramas más coloridos (de capítulos distintos: META[id]["fotos"] o los 8 primeros) y renderiza la miniatura."""
    pub = f"public/rec/{rid}"
    os.makedirs(pub, exist_ok=True)
    tmp = f"{carpeta(rid)}/candidatas"
    os.makedirs(tmp, exist_ok=True)
    mejores = []
    candidatos = META[rid].get("fotos") or GRUPOS[rid][:8]
    if all("@" in c for c in candidatos):  # «nombre@segundos»: fotogramas elegidos a mano, en este orden
        for k, c in enumerate(candidatos):
            n, t = c.split("@")
            mejores.append((-k, k, float(t), n))
        candidatos = []
    for k, n in enumerate(candidatos):
        fin = fin_util(n)
        puntos = []
        for j, frac in enumerate((0.2, 0.35, 0.5, 0.65, 0.8)):
            f = f"{tmp}/{k}_{j}.jpg"
            if not os.path.exists(f):
                sh(["ffmpeg", "-v", "error", "-y", "-ss", f"{fin * frac:.2f}", "-i", f"{n}.mp4", "-frames:v", "1",
                    "-vf", "crop=1080:1000:0:450,scale=216:200", f])
            puntos.append((colorido(f), fin * frac))
        mejores.append((max(puntos)[0], k, max(puntos)[1], n))
    mejores.sort(reverse=True)
    fotos = []
    for i, (_, k, t, n) in enumerate(mejores[:3]):
        f = f"{pub}/foto{i}.jpg"
        sh(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", f"{n}.mp4", "-frames:v", "1", "-q:v", "2", f])
        fotos.append(f"rec/{rid}/foto{i}.jpg")
    m = META[rid]
    p = props_file(rid, "miniatura", {"texto": m["miniatura"], "badge": f"{len(GRUPOS[rid])} PREGUNTAS",
                                       "fotos": fotos, "acento": m["acento"]})
    sal = f"recopilaciones/{rid}-miniatura.jpg"
    sh(["npx", "remotion", "still", "RecMiniatura", sal, f"--props={p}", "--image-format=jpeg",
        "--jpeg-quality=92", "--log=error"])
    print(rid, "miniatura", [x[3] for x in mejores[:3]], flush=True)


def mmss(s):
    s = int(s)
    return f"{s // 3600}:{s % 3600 // 60:02d}:{s % 60:02d}" if s >= 3600 else f"{s // 60:02d}:{s % 60:02d}"


def txt(rid):
    d = carpeta(rid)
    dur = json.load(open(f"{d}/duraciones.json"))
    m = META[rid]
    caps = [titulo_corto(n) for n in GRUPOS[rid]]
    t = 0.0
    lineas = [f"{mmss(0)} Introducción"]
    t += dur[0]
    for c, x in zip(caps, dur[1:-1]):
        lineas.append(f"{mmss(t)} {c}")
        t += x
    lineas.append(f"{mmss(t)} Final")
    gancho = m["intro"].split("?")[0] + "?"
    desc = (f"{gancho} En esta recopilación de Frecuencia Cero reunimos {len(caps)} explicaciones cortas sobre "
            f"{m.get('sobre', m['tema'].lower())}, una detrás de otra, para verlas de corrido.\n\n"
            "⏱️ Capítulos\n" + "\n".join(lineas) + "\n\n"
            "⚡ En Frecuencia Cero explicamos la ciencia que hay detrás de lo cotidiano. Suscríbete para no perderte la próxima.\n\n"
            f"{m['hashtags']}")
    open(f"recopilaciones/{rid}.txt", "w").write(f"TITULO: {m['titulo']}\nDESCRIP:\n{desc}\n")


PASOS = {"paneles": paneles, "capitulos": capitulos, "remezclar": remezclar, "tts": tts, "intro": intro, "unir": unir,
         "miniatura": miniatura, "txt": txt}

if __name__ == "__main__":
    paso = sys.argv[1]
    ids = sys.argv[2:] or list(GRUPOS)
    if paso == "outro":
        outro()
    elif paso == "todo":
        outro()
        for rid in ids:
            for f in (paneles, capitulos, tts, intro, unir, miniatura, txt):
                f(rid)
    else:
        for rid in ids:
            PASOS[paso](rid)
