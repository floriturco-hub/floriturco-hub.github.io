# Lote de 100 videos (pedido del 2026-12-02, noche)

Los 9 pendientes del segundo lote de 40 (`ideas/lote40-2.md`) + 91 ideas nuevas de `ideas/banco-vol7.md` (marcadas con ✅).
**Los publica el usuario a mano:** no los programes ni los publiques con Make ni con Metricool.

Flujo: guion (`guion/<c>/guion.txt`) → `bash herramientas/tts2.sh <c>` (narración `eleven_v4`, voz Pablo, `atempo=1.1`, y `narracion.json` desde las marcas de tiempo de ElevenLabs, sin Whisper) → `Escenas.tsx` con `T` → `python3 herramientas/tfill.py <c>` → `python3 herramientas/comp.py '<json>'` (`Short calidad="alta"`, `SIN_LOGO`) → `bash herramientas/render.sh <Comp> <mp4>` (−14 LUFS) → TXT en `drive/<mp4>.txt` → Action «Subir videos a Drive».

Créditos de ElevenLabs: ~250 por video (~0,40 por carácter con `eleven_v4`; medido en `ideas/prueba-costes.md`); además se regeneraron 31 narraciones (~8.000 créditos) al pasar de Whisper a `tts2.sh`.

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
| 55 | `canocristales` | `cano-cristales` | `CanoCristales` | MP4 + Drive |
| 56 | `uyuni` | `uyuni-espejo` | `UyuniEspejo` | MP4 + Drive |
| 57 | `pororoca` | `pororoca` | `Pororoca` | MP4 + Drive |
| 58 | `atrapanieblas` | `atrapanieblas` | `Atrapanieblas` | MP4 + Drive |
| 59 | `saltoangel` | `salto-angel` | `SaltoAngel` | MP4 + Drive |
| 60 | `peritomoreno` | `perito-moreno` | `PeritoMoreno` | MP4 + Drive |
| 61 | `dunas` | `dunas-cantan` | `DunasCantan` | MP4 + Drive |
| 62 | `glaciarsangra` | `glaciar-sangra` | `GlaciarSangra` | MP4 + Drive |
| 63 | `darvaza` | `crater-darvaza` | `CraterDarvaza` | MP4 + Drive |
| 64 | `bahiabrilla` | `bahia-brilla` | `BahiaBrilla` | MP4 + Drive |
| 65 | `geiser` | `geiser` | `Geiser` | MP4 + Drive |
| 66 | `everest` | `everest-crece` | `EverestCrece` | MP4 + Drive |
| 67 | `saharaverde` | `sahara-verde` | `SaharaVerde` | MP4 + Drive |
| 68 | `nazare` | `nazare-olas` | `NazareOlas` | MP4 + Drive |
| 69 | `sauna` | `sauna-90` | `Sauna90` | MP4 + Drive |
| 70 | `oymyakon` | `oymyakon` | `Oymyakon` | MP4 + Drive |
| 71 | `tunelazul` | `tunel-azul` | `TunelAzul` | MP4 + Drive |
| 72 | `yakhchal` | `yakhchal` | `Yakhchal` | MP4 + Drive |
| 73 | `cigarras` | `cigarras-17` | `Cigarras17` | MP4 + Drive |
| 74 | `luciernagas` | `luciernagas-sincronia` | `LuciernagasSincronia` | MP4 + Drive |
| 75 | `pulpo` | `pulpo-corazones` | `PulpoCorazones` | MP4 + Drive |
| 76 | `jirafa` | `jirafa-mareo` | `JirafaMareo` | MP4 + Drive |
| 77 | `basilisco` | `basilisco` | `Basilisco` | MP4 + Drive |
| 78 | `tardigrado` | `tardigrado` | `Tardigrado` | MP4 + Drive |
| 79 | `medusa` | `medusa-inmortal` | `MedusaInmortal` | MP4 + Drive |
| 80 | `abejashex` | `abejas-hexagono` | `AbejasHexagono` | MP4 + Drive |
| 81 | `pinguino` | `pinguino-patas` | `PinguinoPatas` | MP4 + Drive |
| 82 | `ronroneo` | `ronroneo` | `Ronroneo` | MP4 + Drive |
| 83 | `delfindormir` | `delfin-dormir` | `DelfinDormir` | MP4 + Drive |
| 84 | `pajarosv` | `pajaros-v` | `PajarosV` | MP4 + Drive |
| 85 | `abejamuere` | `abeja-muere` | `AbejaMuere` | MP4 + Drive |
| 86 | `gecko` | `gecko-techo` | `GeckoTecho` | MP4 + Drive |
| 87 | `pulga` | `pulga-salto` | `PulgaSalto` | MP4 + Drive |
| 88 | `escarabajo` | `escarabajo-bombardero` | `EscarabajoBombardero` | MP4 + Drive |
| 89 | `ajolote` | `ajolote` | `Ajolote` | MP4 + Drive |
| 90 | `colibri` | `colibri` | `Colibri` | MP4 + Drive |
| 91 | `osopolar` | `oso-polar` | `OsoPolar` | MP4 + Drive |
| 92 | `monarca` | `mariposa-monarca` | `MariposaMonarca` | MP4 + Drive |
| 93 | `llorarespacio` | `llorar-espacio` | `LlorarEspacio` | MP4 + Drive |
| 94 | `plumamartillo` | `pluma-martillo` | `PlumaMartillo` | MP4 + Drive |
| 95 | `venusdia` | `venus-dia` | `VenusDia` | MP4 + Drive |
| 96 | `cieloviol` | `cielo-violeta` | `CieloVioleta` | MP4 + Drive |
| 97 | `bisiesto` | `bisiesto` | `Bisiesto` | MP4 + Drive |
| 98 | `concretoromano` | `concreto-romano` | `ConcretoRomano` | MP4 + Drive |
| 99 | `salidaverde` | `salida-verde` | `SalidaVerde` | MP4 + Drive |
| 100 | `qwerty` | `teclado-qwerty` | `TecladoQwerty` | MP4 + Drive |
