# Segundo lote de 40 videos (pedido del 2026-12-02, tarde)

Estado por video: guion → narración → Whisper → escenas → MP4 → Drive. Se actualiza al avanzar.

- `pasta-jugo` salió del lote: repetía `jugo-naranja` (carpeta `naranja`). Lo sustituye `perros-color`.
- Los 9 últimos se quedaron sin narración (saldo de ElevenLabs agotado en `velcro`) y se terminaron con el lote de 100 (`ideas/lote100.md`), con `herramientas/tts2.sh`.
- Para terminarlos, con una clave con saldo: narración (`eleven_v4`, voz Pablo, `atempo=1.1`) → Whisper (de uno en uno) → rellenar `T` con las palabras de cada clave (comentario a la derecha) → composición (`<Comp>.tsx` con `Short`, `SIN_LOGO`, `calidad="alta"`, etiquetas y tics) y registro en `Root.tsx` → render a −14 LUFS → Action de Drive.

| # | Carpeta | MP4 | Composición | Estado |
|---|---|---|---|---|
| 1 | `huevosmarrones` | `huevos-marrones` | `HuevosMarrones` | MP4 + Drive (2026-12-02) |
| 2 | `tomatesabor` | `tomate-sin-sabor` | `TomateSinSabor` | MP4 + Drive (2026-12-02) |
| 3 | `cocavidrio` | `coca-vidrio` | `CocaVidrio` | MP4 + Drive (2026-12-02) |
| 4 | `apio` | `apio-calorias` | `ApioCalorias` | MP4 + Drive (2026-12-02) |
| 5 | `aranas` | `aranas-dormir` | `AranasDormir` | MP4 + Drive (2026-12-02) |
| 6 | `afeitar` | `afeitar-pelo` | `AfeitarPelo` | MP4 + Drive (2026-12-02) |
| 7 | `pezmemoria` | `pez-memoria` | `PezMemoria` | MP4 + Drive (2026-12-02) |
| 8 | `murcielagos` | `murcielagos-ciegos` | `MurcielagosCiegos` | MP4 + Drive (2026-12-02) |
| 9 | `avestruz` | `avestruz-cabeza` | `AvestruzCabeza` | MP4 + Drive (2026-12-02) |
| 10 | `cucaracha` | `cucaracha-bomba` | `CucarachaBomba` | MP4 + Drive (2026-12-02) |
| 11 | `lunadesaparece` | `luna-desaparece` | `LunaDesaparece` | MP4 + Drive (2026-12-02) |
| 12 | `agujeronegro` | `agujero-negro` | `AgujeroNegro` | MP4 + Drive (2026-12-02) |
| 13 | `cucharada` | `cucharada-estrella` | `CucharadaEstrella` | MP4 + Drive (2026-12-02) |
| 14 | `reactor` | `reactor-nadar` | `ReactorNadar` | MP4 + Drive (2026-12-02) |
| 15 | `huracanbomba` | `huracan-bomba` | `HuracanBomba` | MP4 + Drive (2026-12-02) |
| 16 | `volcanbasura` | `volcan-basura` | `VolcanBasura` | MP4 + Drive (2026-12-02) |
| 17 | `arrozrecalentado` | `arroz-recalentado` | `ArrozRecalentado` | MP4 + Drive (2026-12-02) |
| 18 | `parmesano` | `parmesano-cristales` | `ParmesanoCristales` | MP4 + Drive (2026-12-02) |
| 19 | `tecolor` | `te-cambia-color` | `TeCambiaColor` | MP4 + Drive (2026-12-02) |
| 20 | `hieloseco` | `hielo-seco` | `HieloSeco` | MP4 + Drive (2026-12-02) |
| 21 | `mentos` | `mentos-coca` | `MentosCoca` | MP4 + Drive (2026-12-02) |
| 22 | `papaverde` | `papa-verde` | `PapaVerde` | MP4 + Drive (2026-12-02) |
| 23 | `aluminio` | `aluminio-lado` | `AluminioLado` | MP4 + Drive (2026-12-02) |
| 24 | `salhervir` | `sal-hervir` | `SalHervir` | MP4 + Drive (2026-12-02) |
| 25 | `botijo` | `botijo-frio` | `BotijoFrio` | MP4 + Drive (2026-12-02) |
| 26 | `huesorisa` | `hueso-risa` | `HuesoRisa` | MP4 + Drive (2026-12-02) |
| 27 | `cerebrohelado` | `cerebro-congelado` | `CerebroCongelado` | MP4 + Drive (2026-12-02) |
| 28 | `menta` | `menta-fria` | `MentaFria` | MP4 + Drive (2026-12-02) |
| 29 | `lenguaposte` | `lengua-poste` | `LenguaPoste` | MP4 + Drive (2026-12-02) |
| 30 | `venas` | `venas-azules` | `VenasAzules` | MP4 + Drive (2026-12-02) |
| 31 | `olorlluvia` | `olor-lluvia` | `OlorLluvia` | MP4 + Drive (2026-12-02) |
| 32 | `velcro` | `velcro` | `Velcro` | MP4 + Drive (lote 100) |
| 33 | `termo` | `termo-calor` | `TermoCalor` | MP4 + Drive (lote 100) |
| 34 | `codigobarras` | `codigo-barras` | `CodigoBarras` | MP4 + Drive (lote 100) |
| 35 | `cajanegra` | `caja-negra` | `CajaNegra` | MP4 + Drive (lote 100) |
| 36 | `cerillo` | `cerillo` | `Cerillo` | MP4 + Drive (lote 100) |
| 37 | `dron` | `dron-gira` | `DronGira` | MP4 + Drive (lote 100) |
| 38 | `estacioncae` | `estacion-no-cae` | `EstacionNoCae` | MP4 + Drive (lote 100) |
| 39 | `fotosluna` | `fotos-luna` | `FotosLuna` | MP4 + Drive (lote 100) |
| 40 | `perroscolor` | `perros-color` | `PerrosColor` | MP4 + Drive (lote 100) |

## Composiciones de los 9 pendientes (para `herramientas/comp.py`)

Cuando estén la narración y `narracion.json`, rellenar `T` con `herramientas/tfill.py <carpeta>` y crear cada composición con:

```
velcro        {"c":"velcro","comp":"Velcro","const":"DURACION_VELCRO_S","eti":[["Ganchos + lazos, sin pegamento","ganchitos","presionarlas","cyan"],["1941: inspirado en los cadillos","cadillos","asi","yellow"]],"tics":["0.6","T.ruido","T.copio"]}
termo         {"c":"termo","comp":"TermoCalor","const":"DURACION_TERMO_CALOR_S","eti":[["Vacío: el calor no pasa","vacio","espejos","cyan"],["El mismo truco que las naves","mantas","asi","yellow"]],"tics":["0.6","T.vacio","T.mantas"]}
codigobarras  {"c":"codigobarras","comp":"CodigoBarras","const":"DURACION_CODIGO_BARRAS_S","eti":[["Negro absorbe, blanco refleja","negras","cada","yellow"],["1974: un paquete de chicles","chicles","eso","yellow"]],"tics":["0.6","T.instante","T.chicles"]}
cajanegra     {"c":"cajanegra","comp":"CajaNegra","const":"DURACION_CAJA_NEGRA_S","eti":[["Naranja, para encontrarla","franjas","dos","orange"],["3400 G y 1100 °C","grados","asi","orange"]],"tics":["0.6","T.franjas","T.golpes"]}
cerillo       {"c":"cerillo","comp":"Cerillo","const":"DURACION_CERILLO_S","eti":[["Fósforo rojo en la caja","rojo","raspar","red"],["Separados: seguros","separados","asi","yellow"]],"tics":["0.6","T.fuego","T.chispa"]}
dron          {"c":"dron","comp":"DronGira","const":"DURACION_DRON_GIRA_S","eti":[["2 hélices en cada sentido","vueltas","avanzar","cyan"],["Girar: unas aceleran, otras frenan","acelera","asi","yellow"]],"tics":["0.6","T.cancelan","T.desequilibrio"]}
estacioncae   {"c":"estacioncae","comp":"EstacionNoCae","const":"DURACION_ESTACION_NO_CAE_S","eti":[["Gravedad allí arriba: ~90 %","fuerte","cayendo","yellow"],["Cae de lado a 28.000 km/h","hora","eso","yellow"]],"tics":["0.6","T.nunca","T.hora"]}
fotosluna     {"c":"fotosluna","comp":"FotosLuna","const":"DURACION_FOTOS_LUNA_S","eti":[["Exposición corta: no salen las estrellas","exposicion","estacion","yellow"],["Haz la prueba con tu celular","noche","eso","yellow"]],"tics":["0.6","T.montaje","T.negro2"]}
perroscolor   {"c":"perroscolor","comp":"PerrosColor","const":"DURACION_PERROS_COLOR_S","eti":[["Perros: 2 conos (azul y amarillo)","dos","azules","yellow"],["Rojo sobre verde: casi igual","tono","perro2","yellow"]],"tics":["0.6","T.mito","T.tono"]}
```
