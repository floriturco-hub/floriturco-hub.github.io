# Prueba de costes de ElevenLabs: Whisper vs. marcas de tiempo (2026-12-03)

Dos Shorts nuevos, mismo modelo (`eleven_v4`, voz Pablo, plan Starter), saldo leído con `GET /v1/user/subscription` antes y después de cada narración.

| Video | Método | Caracteres del guion | Saldo antes | Saldo después | Créditos | Créditos/carácter |
|---|---|---|---|---|---|---|
| `lago-rosa` | `herramientas/tts.sh` (sin marcas) + Whisper | 657 | 4.367 | 4.104 | **263** | 0,40 |
| `perro-norte` | `herramientas/tts2.sh` (`/with-timestamps`) | 608 | 4.104 | 3.861 | **243** | 0,40 |

Conclusiones:
- Un Short de 30-40 s cuesta **~250 créditos**, no ~900. El coste depende solo del número de caracteres del guion (~0,40 por carácter); pedir las marcas de tiempo no cuesta nada extra.
- Whisper no gasta créditos de ElevenLabs, pero sí tiempo y uso de Claude: 70 s de transcripción (solo, sin render en paralelo) y 4 palabras mal (`Porque`, `dunaliela`, `Redba`, `flota`) que hubo que revisar y corregir con `difw.py`/`fixw.py`. Con `tts2.sh`, narración y tiempos tardaron 9 s y las palabras salen exactas del guion.
- El contador del saldo tarda unos 20-60 s en actualizarse después de cada petición.
- Con 40.000 créditos al mes caben ~150 Shorts.
