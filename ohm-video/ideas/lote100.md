# Lote de 100 videos (pedido del 2026-12-02, noche)

Los 9 pendientes del segundo lote de 40 (`ideas/lote40-2.md`) + 91 ideas nuevas de `ideas/banco-vol7.md` (marcadas con ✅).
**Los publica el usuario a mano:** no los programes ni los publiques con Make ni con Metricool.

Flujo: guion (`guion/<c>/guion.txt`) → `bash herramientas/tts2.sh <c>` (narración `eleven_v4`, voz Pablo, `atempo=1.1`, y `narracion.json` desde las marcas de tiempo de ElevenLabs, sin Whisper) → `Escenas.tsx` con `T` → `python3 herramientas/tfill.py <c>` → `python3 herramientas/comp.py '<json>'` (`Short calidad="alta"`, `SIN_LOGO`) → `bash herramientas/render.sh <Comp> <mp4>` (−14 LUFS) → TXT en `drive/<mp4>.txt` → Action «Subir videos a Drive».

Créditos de ElevenLabs: ~900 por video; además se regeneraron 31 narraciones (~8.000 créditos) al pasar de Whisper a `tts2.sh`.

| # | Carpeta | MP4 | Composición | Estado |
|---|---|---|---|---|
| 1 | `velcro` | `velcro` | `Velcro` | MP4 + Drive (venía de lote40-2) |
| 2 | `termo` | `termo-calor` | `TermoCalor` | MP4 + Drive (venía de lote40-2) |
| 3 | `codigobarras` | `codigo-barras` | `CodigoBarras` | MP4 + Drive (venía de lote40-2) |
| 4 | `cajanegra` | `caja-negra` | `CajaNegra` | MP4 + Drive (venía de lote40-2) |
| 5 | `cerillo` | `cerillo` | `Cerillo` | MP4 + Drive (venía de lote40-2) |
| 6 | `dron` | `dron-gira` | `DronGira` | MP4 + Drive (venía de lote40-2) |
| 7 | `estacioncae` | `estacion-no-cae` | `EstacionNoCae` | MP4 + Drive (venía de lote40-2) |
| 8 | `fotosluna` | `fotos-luna` | `FotosLuna` | MP4 + Drive (venía de lote40-2) |
| 9 | `perroscolor` | `perros-color` | `PerrosColor` | MP4 + Drive (venía de lote40-2) |
| 10 | `castor` | `helado-castor` | `HeladoCastor` | MP4 + Drive |
| 11 | `carne` | `carne-roja` | `CarneRoja` | MP4 + Drive |
| 12 | `cerebro10` | `cerebro-diez` | `CerebroDiez` | MP4 + Drive |
| 13 | `leeroscuras` | `leer-oscuras` | `LeerOscuras` | MP4 + Drive |
| 14 | `unasmuerto` | `unas-muerto` | `UnasMuerto` | MP4 + Drive |
| 15 | `sonambulo` | `sonambulo` | `Sonambulo` | MP4 + Drive |
| 16 | `sindormir` | `sin-dormir` | `SinDormir` | MP4 + Drive |
| 17 | `teflon` | `teflon-pegado` | `TeflonPegado` | MP4 + Drive |
| 18 | `baguette` | `baguette-cortes` | `BaguetteCortes` | MP4 + Drive |
| 19 | `vibracion` | `vibracion-fantasma` | `VibracionFantasma` | MP4 + Drive |
| 20 | `flato` | `flato-correr` | `FlatoCorrer` | MP4 + Drive |
| 21 | `bostezo` | `bostezo-contagio` | `BostezoContagio` | MP4 + Drive |
| 22 | `dejavu` | `deja-vu` | `DejaVu` | MP4 + Drive |
| 23 | `olorcasa` | `olor-casa` | `OlorCasa` | MP4 + Drive |
| 24 | `cancion` | `cancion-pegada` | `CancionPegada` | MP4 + Drive |
| 25 | `tiempovuela` | `tiempo-vuela` | `TiempoVuela` | MP4 + Drive |
| 26 | `unasdom` | `unas-dominante` | `UnasDominante` | MP4 + Drive |
| 27 | `hipo` | `hipo` | `Hipo` | MP4 + Drive |
| 28 | `pielgallina` | `piel-gallina` | `PielGallina` | MP4 + Drive |
| 29 | `hambre` | `hambre-enojo` | `HambreEnojo` | MP4 + Drive |
| 30 | `vozmanana` | `voz-manana` | `VozManana` | MP4 + Drive |
| 31 | `rascar` | `rascar-picor` | `RascarPicor` | MP4 + Drive |
| 32 | `verbajoagua` | `ver-bajo-agua` | `VerBajoAgua` | MP4 + Drive |
| 33 | `lunaenorme` | `luna-enorme` | `LunaEnorme` | MP4 + Drive |
| 34 | `vantablack` | `vantablack` | `Vantablack` | MP4 + Drive |
| 35 | `magenta` | `color-magenta` | `ColorMagenta` | MP4 + Drive |
| 36 | `pareidolia` | `pareidolia` | `Pareidolia` | MP4 + Drive |
| 37 | `azulantiguo` | `azul-antiguo` | `AzulAntiguo` | MP4 + Drive |
| 38 | `faceid` | `face-id` | `FaceId` | MP4 + Drive |
| 39 | `acelerometro` | `acelerometro` | `Acelerometro` | MP4 + Drive |
| 40 | `tintae` | `tinta-electronica` | `TintaElectronica` | MP4 + Drive |
| 41 | `relojarena` | `reloj-arena` | `RelojArena` | MP4 + Drive |
| 42 | `estela` | `estela-avion` | `EstelaAvion` | MP4 + Drive |
| 43 | `bulbo` | `bulbo-barco` | `BulboBarco` | MP4 + Drive |
| 44 | `balasto` | `balasto-vias` | `BalastoVias` | MP4 + Drive |
| 45 | `globoaero` | `globo-aerostatico` | `GloboAerostatico` | MP4 + Drive |
| 46 | `lucesavion` | `luces-avion` | `LucesAvion` | MP4 + Drive |
| 47 | `candadohueco` | `candado-agujero` | `CandadoAgujero` | MP4 + Drive |
| 48 | `ventilador` | `ventilador-dormir` | `VentiladorDormir` | MP4 + Drive |
| 49 | `cables` | `cables-enredan` | `CablesEnredan` | MP4 + Drive |
| 50 | `lana` | `lana-encoge` | `LanaEncoge` | MP4 + Drive |
| 51 | `aguaoxigenada` | `agua-oxigenada` | `AguaOxigenada` | MP4 + Drive |
| 52 | `origami` | `origami-espacio` | `OrigamiEspacio` | MP4 + Drive |
| 53 | `lapizespacio` | `lapiz-espacio` | `LapizEspacio` | MP4 + Drive |
| 54 | `libroviejo` | `libro-viejo` | `LibroViejo` | MP4 + Drive |
| 55 | `canocristales` | `cano-cristales` | `CanoCristales` | MP4 |
| 56 | `uyuni` | `uyuni-espejo` | `UyuniEspejo` | MP4 |
| 57 | `pororoca` | `pororoca` | `Pororoca` | MP4 |
| 58 | `atrapanieblas` | `atrapanieblas` | `Atrapanieblas` | MP4 |
| 59 | `saltoangel` | `salto-angel` | `SaltoAngel` | MP4 |
| 60 | `peritomoreno` | `perito-moreno` | `PeritoMoreno` | MP4 |
| 61 | `dunas` | `dunas-cantan` | `DunasCantan` | MP4 |
| 62 | `glaciarsangra` | `glaciar-sangra` | `GlaciarSangra` | MP4 |
| 63 | `darvaza` | `crater-darvaza` | `CraterDarvaza` | MP4 |
| 64 | `bahiabrilla` | `bahia-brilla` | `BahiaBrilla` | MP4 |
| 65 | `geiser` | `geiser` | `Geiser` | MP4 |
| 66 | `everest` | `everest-crece` | `EverestCrece` | MP4 |
| 67 | `saharaverde` | `sahara-verde` | `SaharaVerde` | MP4 |
| 68 | `nazare` | `nazare-olas` | `NazareOlas` | MP4 |
| 69 | `sauna` | `sauna-90` | `Sauna90` | MP4 |
| 70 | `oymyakon` | `oymyakon` | `Oymyakon` | MP4 |
| 71 | `tunelazul` | `tunel-azul` | `TunelAzul` | MP4 |
| 72 | `yakhchal` | `yakhchal` | `Yakhchal` | MP4 |
| 73 | `cigarras` | `cigarras-17` | `Cigarras17` | MP4 |
| 74 | `luciernagas` | `luciernagas-sincronia` | `LuciernagasSincronia` | MP4 |
| 75 | `pulpo` | `pulpo-corazones` | `PulpoCorazones` | MP4 |
| 76 | `jirafa` | `jirafa-mareo` | `JirafaMareo` | MP4 |
| 77 | `basilisco` | `basilisco` | `Basilisco` | MP4 |
| 78 | `tardigrado` | `tardigrado` | `Tardigrado` | MP4 |
| 79 | `medusa` | `medusa-inmortal` | `MedusaInmortal` | MP4 |
| 80 | `abejashex` | `abejas-hexagono` | `AbejasHexagono` | MP4 |
| 81 | `pinguino` | `pinguino-patas` | `PinguinoPatas` | MP4 |
| 82 | `ronroneo` | `ronroneo` | `Ronroneo` | MP4 |
| 83 | `delfindormir` | `delfin-dormir` | `DelfinDormir` | MP4 |
| 84 | `pajarosv` | `pajaros-v` | `PajarosV` | escenas + narración, falta render |
| 85 | `abejamuere` | `abeja-muere` | `AbejaMuere` | escenas + narración, falta render |
| 86 | `gecko` | `gecko-techo` | `GeckoTecho` | escenas + narración, falta render |
| 87 | `pulga` | `pulga-salto` | `PulgaSalto` | escenas + narración, falta render |
| 88 | `escarabajo` | `escarabajo-bombardero` | `EscarabajoBombardero` | escenas + narración, falta render |
| 89 | `ajolote` | `ajolote` | `Ajolote` | escenas + narración, falta render |
| 90 | `colibri` | `colibri` | `Colibri` | escenas + narración, falta render |
| 91 | `osopolar` | `oso-polar` | `OsoPolar` | escenas + narración, falta render |
| 92 | `monarca` | `mariposa-monarca` | `MariposaMonarca` | escenas + narración, falta render |
| 93 | `llorarespacio` | `llorar-espacio` | `LlorarEspacio` | escenas + narración, falta render |
| 94 | `plumamartillo` | `pluma-martillo` | `PlumaMartillo` | escenas + narración, falta render |
| 95 | `venusdia` | `venus-dia` | `VenusDia` | escenas + narración, falta render |
| 96 | `cieloviol` | `cielo-violeta` | `CieloVioleta` | escenas + narración, falta render |
| 97 | `bisiesto` | `bisiesto` | `Bisiesto` | escenas + narración, falta render |
| 98 | `concretoromano` | `concreto-romano` | `ConcretoRomano` | escenas + narración, falta render |
| 99 | `salidaverde` | `salida-verde` | `SalidaVerde` | escenas + narración, falta render |
| 100 | `qwerty` | `teclado-qwerty` | `TecladoQwerty` | escenas + narración, falta render |
