import { Composition } from "remotion";
import { AguaCobro, DURACION_AGUA_S } from "./agua/AguaCobro";
import { AntenaNasa, DURACION_ANTENA_S } from "./antena/AntenaNasa";
import { DURACION_APPLE_S, PortatilTienda } from "./apple/PortatilTienda";
import { BateriaDescargada } from "./bateria/BateriaDescargada";
import { DURACION_CINCO_S, ReglaCinco } from "./cinco/ReglaCinco";
import { DURACION_ESPEJO_S, EspejoMito } from "./espejo/EspejoMito";
import {
  DURACION_IBU_S,
  IbuprofenoGenerico,
} from "./ibuprofeno/IbuprofenoGenerico";
import { DURACION_GAS_S, GasolinaCorte } from "./gasolina/GasolinaCorte";
import { DURACION_HUESOS_S, HuesosRenuevan } from "./huesos/HuesosRenuevan";
import { DURACION_LENGUA_S, MapaLengua } from "./lengua/MapaLengua";
import { DURACION_HIGADO_S, HigadoRegenera } from "./higado/HigadoRegenera";
import { CobreVerde, DURACION_COBRE_S } from "./cobre/CobreVerde";
import { BunuelosGiran, DURACION_BUNUELOS_S } from "./bunuelos/BunuelosGiran";
import { DURACION_BIMETAL_S, TiraBimetalica } from "./bimetal/TiraBimetalica";
import {
  DURACION_CONTACTLESS_S,
  TarjetaContactless,
} from "./contactless/TarjetaContactless";
import { AmnesiaInfantil, DURACION_AMNESIA_S } from "./amnesia/AmnesiaInfantil";
import { DURACION_ESPIA_S, EspejoEspia } from "./espejoespia/EspejoEspia";
import { DURACION_MIMOSA_S, MimosaPudica } from "./mimosa/MimosaPudica";
import { CarpinteroG, DURACION_CARPINTERO_S } from "./carpintero/Carpintero";
import { DURACION_LATA_S, LataAutocalentable } from "./lata/LataAutocalentable";
import { DURACION_GRIPE_S, GripeSabor } from "./gripe/GripeSabor";
import { DURACION_PETA_S, PetaZetas } from "./petazetas/PetaZetas";
import {
  CinturonBloqueo,
  DURACION_CINTURON_S,
} from "./cinturon/CinturonBloqueo";
import { ArenasMovedizas, DURACION_ARENAS_S } from "./arenas/ArenasMovedizas";
import {
  Alcoholimetro,
  DURACION_ALCOHOL_S,
} from "./alcoholimetro/Alcoholimetro";
import { DURACION_SILEN_S, Silenciador } from "./silenciador/Silenciador";
import {
  AsientoEyectable,
  DURACION_EYECT_S,
} from "./eyectable/AsientoEyectable";
import { DURACION_INSTANTE_S, LuzInstante } from "./instante/LuzInstante";
import { LeyDeOhm } from "./LeyDeOhm";
import { SemaforoColores, DURACION_SEMAFOROCOLORES_S } from "./semaforocolores/SemaforoColores";
import { StopOctagono, DURACION_STOPOCTAGONO_S } from "./stopoctagono/StopOctagono";
import { HashtagOrigen, DURACION_HASHTAGORIGEN_S } from "./hashtagorigen/HashtagOrigen";
import { EmojiOrigen, DURACION_EMOJIORIGEN_S } from "./emojiorigen/EmojiOrigen";
import { WifiNombre, DURACION_WIFINOMBRE_S } from "./wifinombre/WifiNombre";
import { TermometroMercurio, DURACION_TERMOMETROMERCURIO_S } from "./termometromercurio/TermometroMercurio";
import { BugPolilla, DURACION_BUGPOLILLA_S } from "./bugpolilla/BugPolilla";
import { SpamNombre, DURACION_SPAMNOMBRE_S } from "./spamnombre/SpamNombre";
import { SubmarinoLastre, DURACION_SUBMARINOLASTRE_S } from "./submarinolastre/SubmarinoLastre";
import { AmazonasPulmon, DURACION_AMAZONASPULMON_S } from "./amazonaspulmon/AmazonasPulmon";
import { ArbolMatusalen, DURACION_ARBOLVIEJO_S } from "./arbolviejo/ArbolMatusalen";
import { SangreLitros, DURACION_SANGRELITROS_S } from "./sangrelitros/SangreLitros";
import { MuelaJuicio, DURACION_MUELAJUICIO_S } from "./muelajuicio/MuelaJuicio";
import { DaltonismoX, DURACION_DALTONISMO_S } from "./daltonismo/DaltonismoX";
import { CoxisCola, DURACION_COXISCOLA_S } from "./coxiscola/CoxisCola";
import { CejasFuncion, DURACION_CEJAS_S } from "./cejas/CejasFuncion";
import { PestanasLargo, DURACION_PESTANAS_S } from "./pestanas/PestanasLargo";
import { SiestaSueno, DURACION_SIESTA_S } from "./siesta/SiestaSueno";
import { AdolescentesSueno, DURACION_ADOLESCENTESSUENO_S } from "./adolescentessueno/AdolescentesSueno";
import { FrioQuema, DURACION_FRIOQUEMA_S } from "./frioquema/FrioQuema";
import { CebollaDulce, DURACION_CEBOLLADULCE_S } from "./cebolladulce/CebollaDulce";
import { CafeCabras, DURACION_CAFECABRAS_S } from "./cafecabras/CafeCabras";
import { PapaPeru, DURACION_PAPAPERU_S } from "./papaperu/PapaPeru";
import { SangriasMedicas, DURACION_SANGRIASMEDICAS_S } from "./sangriasmedicas/SangriasMedicas";
import { BilleteChina, DURACION_BILLETECHINA_S } from "./billetechina/BilleteChina";
import { EnigmaMaquina, DURACION_ENIGMAMAQUINA_S } from "./enigmamaquina/EnigmaMaquina";
import { ApoloComputadora, DURACION_APOLOCOMPUTADORA_S } from "./apolocomputadora/ApoloComputadora";
import { Chernobil, DURACION_CHERNOBIL_S } from "./chernobil/Chernobil";
import { Hindenburg, DURACION_HINDENBURG_S } from "./hindenburg/Hindenburg";
import { Pompeya, DURACION_POMPEYA_S } from "./pompeya/Pompeya";
import { PiramidesObreros, DURACION_PIRAMIDESOBREROS_S } from "./piramidesobreros/PiramidesObreros";
import { MedievalBanarse, DURACION_MEDIEVALBANARSE_S } from "./medievalbanarse/MedievalBanarse";
import { RichterEscala, DURACION_RICHTERESCALA_S } from "./richterescala/RichterEscala";
import { PompasColores, DURACION_POMPASCOLORES_S } from "./pompascolores/PompasColores";
import { AvionSustentacion, DURACION_AVIONSUSTENTACION_S } from "./avionsustentacion/AvionSustentacion";
import { EspejoPlata, DURACION_ESPEJOPLATA_S } from "./espejoplata/EspejoPlata";
import { PenicilinaMoho, DURACION_PENICILINAMOHO_S } from "./penicilinamoho/PenicilinaMoho";
import { MicroondasInventor, DURACION_MICROONDASINVENTOR_S } from "./microondasinventor/MicroondasInventor";
import { RioCurvas, DURACION_RIOCURVAS_S } from "./riocurvas/RioCurvas";
import { AntartidaDesierto, DURACION_ANTARTIDADESIERTO_S } from "./antartidadesierto/AntartidaDesierto";
import { FitoplanctonOxigeno, DURACION_FITOPLANCTONOXIGENO_S } from "./fitoplanctonoxigeno/FitoplanctonOxigeno";
import { FosaMarianas, DURACION_FOSAMARIANAS_S } from "./fosamarianas/FosaMarianas";
import { MaunaKea, DURACION_MAUNAKEA_S } from "./maunakea/MaunaKea";
import { OlimpoVolcan, DURACION_OLIMPOVOLCAN_S } from "./olimpovolcan/OlimpoVolcan";
import { TsunamiVelocidad, DURACION_TSUNAMIVELOCIDAD_S } from "./tsunamivelocidad/TsunamiVelocidad";
import { ArenaVerde, DURACION_ARENAVERDE_S } from "./arenaverde/ArenaVerde";
import { NieveRoja, DURACION_NIEVEROJA_S } from "./nieveroja/NieveRoja";
import { RayoBola, DURACION_RAYOBOLA_S } from "./rayobola/RayoBola";
import { ArcoirisLunar, DURACION_ARCOIRISLUNAR_S } from "./arcoirislunar/ArcoirisLunar";
import { AguaOrigen, DURACION_AGUAORIGEN_S } from "./aguaorigen/AguaOrigen";
import { AndromedaChoque, DURACION_ANDROMEDACHOQUE_S } from "./andromedachoque/AndromedaChoque";
import { ViaLactea, DURACION_VIALACTEA_S } from "./vialactea/ViaLactea";
import { NeptunoVientos, DURACION_NEPTUNOVIENTOS_S } from "./neptunovientos/NeptunoVientos";
import { SaturnoHexagono, DURACION_SATURNOHEXAGONO_S } from "./saturnohexagono/SaturnoHexagono";
import { SolTamano, DURACION_SOLTAMANO_S } from "./soltamano/SolTamano";
import { LunaSismos, DURACION_LUNASISMOS_S } from "./lunasismos/LunaSismos";
import { PirataParche, DURACION_PIRATAPARCHE_S } from "./pirataparche/PirataParche";
import { CiclopeElefante, DURACION_CICLOPEELEFANTE_S } from "./ciclopeelefante/CiclopeElefante";
import { SirenaManati, DURACION_SIRENAMANATI_S } from "./sirenamanati/SirenaManati";
import { RatonQueso, DURACION_RATONQUESO_S } from "./ratonqueso/RatonQueso";
import { PerroMiedo, DURACION_PERROMIEDO_S } from "./perromiedo/PerroMiedo";
import { PezVolador, DURACION_PEZVOLADOR_S } from "./pezvolador/PezVolador";
import { EsponjaAnimal, DURACION_ESPONJAANIMAL_S } from "./esponjaanimal/EsponjaAnimal";
import { CoralAnimal, DURACION_CORALANIMAL_S } from "./coralanimal/CoralAnimal";
import { TortugaJonathan, DURACION_TORTUGAJONATHAN_S } from "./tortugajonathan/TortugaJonathan";
import { ElefanteDuelo, DURACION_ELEFANTEDUELO_S } from "./elefanteduelo/ElefanteDuelo";
import { JirafaDuerme, DURACION_JIRAFADUERME_S } from "./jirafaduerme/JirafaDuerme";
import { OvejaLana, DURACION_OVEJALANA_S } from "./ovejalana/OvejaLana";
import { CabraDesmayo, DURACION_CABRADESMAYO_S } from "./cabradesmayo/CabraDesmayo";
import { GatoMaulla, DURACION_GATOMAULLA_S } from "./gatomaulla/GatoMaulla";
import { PolillaLuz, DURACION_POLILLALUZ_S } from "./polillaluz/PolillaLuz";
import { AranaSeda, DURACION_ARANASEDA_S } from "./aranaseda/AranaSeda";
import { LibelulaCaza, DURACION_LIBELULACAZA_S } from "./libelulacaza/LibelulaCaza";
import { MariquitaPuntos, DURACION_MARIQUITAPUNTOS_S } from "./mariquitapuntos/MariquitaPuntos";
import { MorsaColmillos, DURACION_MORSACOLMILLOS_S } from "./morsacolmillos/MorsaColmillos";
import { TiburonBallena, DURACION_TIBURONBALLENA_S } from "./tiburonballena/TiburonBallena";
import { PinguinoPiedra, DURACION_PINGUINOPIEDRA_S } from "./pinguinopiedra/PinguinoPiedra";
import { HalconPicada, DURACION_HALCONPICADA_S } from "./halconpicada/HalconPicada";
import { AguilaVista, DURACION_AGUILAVISTA_S } from "./aguilavista/AguilaVista";
import { RinoceronteCuerno, DURACION_RINOCERONTECUERNO_S } from "./rinocerontecuerno/RinoceronteCuerno";
import { CalamarGigante, DURACION_CALAMARGIGANTE_S } from "./calamargigante/CalamarGigante";
import { PulpoColor, DURACION_PULPOCOLOR_S } from "./pulpocolor/PulpoColor";
import { SentidosMas, DURACION_SENTIDOSMAS_S } from "./sentidosmas/SentidosMas";
import { ManosFrias, DURACION_MANOSFRIAS_S } from "./manosfrias/ManosFrias";
import { RisaContagio, DURACION_RISACONTAGIO_S } from "./risacontagio/RisaContagio";
import { EstomagoPostre, DURACION_ESTOMAGOPOSTRE_S } from "./estomagopostre/EstomagoPostre";
import { PupilaInteres, DURACION_PUPILAINTERES_S } from "./pupilainteres/PupilaInteres";
import { AdnLargo, DURACION_ADNLARGO_S } from "./adnlargo/AdnLargo";
import { LagrimasTipos, DURACION_LAGRIMASTIPOS_S } from "./lagrimastipos/LagrimasTipos";
import { PielOrgano, DURACION_PIELORGANO_S } from "./pielorgano/PielOrgano";
import { CorazonElectrico, DURACION_CORAZONELECTRICO_S } from "./corazonelectrico/CorazonElectrico";
import { DientesLeche, DURACION_DIENTESLECHE_S } from "./dientesleche/DientesLeche";
import { TiburonElectrico, DURACION_TIBURONELECTRICO_S } from "./tiburonelectrico/TiburonElectrico";
import { CaballoVomito, DURACION_CABALLOVOMITO_S } from "./caballovomito/CaballoVomito";
import { VampiroComparte, DURACION_VAMPIROCOMPARTE_S } from "./vampirocomparte/VampiroComparte";
import { UnasPies, DURACION_UNASPIES_S } from "./unaspies/UnasPies";
import { PeloFuerte, DURACION_PELOFUERTE_S } from "./pelofuerte/PeloFuerte";
import { VasosSangre, DURACION_VASOSSANGRE_S } from "./vasossangre/VasosSangre";
import { RayoSube, DURACION_RAYOSUBE_S } from "./rayosube/RayoSube";
import { ArrobaOrigen, DURACION_ARROBAORIGEN_S } from "./arrobaorigen/ArrobaOrigen";
import { EstrellaDiamante, DURACION_ESTRELLADIAMANTE_S } from "./estrelladiamante/EstrellaDiamante";
import { SolSonido, DURACION_SOLSONIDO_S } from "./solsonido/SolSonido";
import { MarteFobos, DURACION_MARTEFOBOS_S } from "./martefobos/MarteFobos";
import { LapizHexagonal, DURACION_LAPIZHEXAGONAL_S } from "./lapizhexagonal/LapizHexagonal";
import { HieloMarino, DURACION_HIELOMARINO_S } from "./hielomarino/HieloMarino";
import { LimonBateria, DURACION_LIMONBATERIA_S } from "./limonbateria/LimonBateria";
import { PulmonCancha, DURACION_PULMONCANCHA_S } from "./pulmoncancha/PulmonCancha";
import { ElefanteOrejas, DURACION_ELEFANTEOREJAS_S } from "./elefanteorejas/ElefanteOrejas";
import { JirafaLengua, DURACION_JIRAFALENGUA_S } from "./jirafalengua/JirafaLengua";
import { LenguaHuella, DURACION_LENGUAHUELLA_S } from "./lenguahuella/LenguaHuella";
import { RataRisa, DURACION_RATARISA_S } from "./ratarisa/RataRisa";
import { LeonRugido, DURACION_LEONRUGIDO_S } from "./leonrugido/LeonRugido";
import { PerroSuena, DURACION_PERROSUENA_S } from "./perrosuena/PerroSuena";
import { MedusaCerebro, DURACION_MEDUSACEREBRO_S } from "./medusacerebro/MedusaCerebro";
import { BallenaCorazon, DURACION_BALLENACORAZON_S } from "./ballenacorazon/BallenaCorazon";
import { ErizoPuas, DURACION_ERIZOPUAS_S } from "./erizopuas/ErizoPuas";
import { TortugaCaparazon, DURACION_TORTUGACAPARAZON_S } from "./tortugacaparazon/TortugaCaparazon";
import { SerpienteMandibula, DURACION_SERPIENTEMANDIBULA_S } from "./serpientemandibula/SerpienteMandibula";
import { CucarachaCabeza, DURACION_CUCARACHACABEZA_S } from "./cucarachacabeza/CucarachaCabeza";
import { MariposaPatas, DURACION_MARIPOSAPATAS_S } from "./mariposapatas/MariposaPatas";
import { CanguroBebe, DURACION_CANGUROBEBE_S } from "./cangurobebe/CanguroBebe";
import { GallinaHuevos, DURACION_GALLINAHUEVOS_S } from "./gallinahuevos/GallinaHuevos";
import { OrcaDelfin, DURACION_ORCADELFIN_S } from "./orcadelfin/OrcaDelfin";
import { AbejaReina, DURACION_ABEJAREINA_S } from "./abejareina/AbejaReina";
import { MosquitoZumbido, DURACION_MOSQUITOZUMBIDO_S } from "./mosquitozumbido/MosquitoZumbido";
import { VacaAmiga, DURACION_VACAAMIGA_S } from "./vacaamiga/VacaAmiga";
import { CuervoHerramientas, DURACION_CUERVOHERRAMIENTAS_S } from "./cuervoherramientas/CuervoHerramientas";
import { PinguinoRodillas, DURACION_PINGUINORODILLAS_S } from "./pinguinorodillas/PinguinoRodillas";
import { HormigaFila, DURACION_HORMIGAFILA_S } from "./hormigafila/HormigaFila";
import { RadioAmNoche, DURACION_RADIOAMNOCHE_S } from "./radioamnoche/RadioAmNoche";
import { LlaveAuto, DURACION_LLAVEAUTO_S } from "./llaveauto/LlaveAuto";
import { TintaCara, DURACION_TINTACARA_S } from "./tintacara/TintaCara";
import { PantallaPixeles, DURACION_PANTALLAPIXELES_S } from "./pantallapixeles/PantallaPixeles";
import { MouseOptico, DURACION_MOUSEOPTICO_S } from "./mouseoptico/MouseOptico";
import { PuertaGiratoria, DURACION_PUERTAGIRATORIA_S } from "./puertagiratoria/PuertaGiratoria";
import { RefrescoCongela, DURACION_REFRESCOCONGELA_S } from "./refrescocongela/RefrescoCongela";
import { PastaRayas, DURACION_PASTARAYAS_S } from "./pastarayas/PastaRayas";
import { GloboHelio, DURACION_GLOBOHELIO_S } from "./globohelio/GloboHelio";
import { CucharaReves, DURACION_CUCHARAREVES_S } from "./cucharareves/CucharaReves";
import { VeleroViento, DURACION_VELEROVIENTO_S } from "./veleroviento/VeleroViento";
import { LedBlanco, DURACION_LEDBLANCO_S } from "./ledblanco/LedBlanco";
import { ParabrisasRoto, DURACION_PARABRISASROTO_S } from "./parabrisasroto/ParabrisasRoto";
import { TurbulenciaAvion, DURACION_TURBULENCIAAVION_S } from "./turbulenciaavion/TurbulenciaAvion";
import { MicroondasPlato, DURACION_MICROONDASPLATO_S } from "./microondasplato/MicroondasPlato";
import { ContrasenaLarga, DURACION_CONTRASENALARGA_S } from "./contrasenalarga/ContrasenaLarga";
import { TrenCurvas, DURACION_TRENCURVAS_S } from "./trencurvas/TrenCurvas";
import { InodoroAvion, DURACION_INODOROAVION_S } from "./inodoroavion/InodoroAvion";
import { AirbagRapido, DURACION_AIRBAGRAPIDO_S } from "./airbagrapido/AirbagRapido";
import { NucleoTierra, DURACION_NUCLEOTIERRA_S } from "./nucleotierra/NucleoTierra";
import { GotaHamburguesa, DURACION_GOTAHAMBURGUESA_S } from "./gotahamburguesa/GotaHamburguesa";
import { ArenaLoro, DURACION_ARENALORO_S } from "./arenaloro/ArenaLoro";
import { RayoTemperatura, DURACION_RAYOTEMPERATURA_S } from "./rayotemperatura/RayoTemperatura";
import { TiburonGota, DURACION_TIBURONGOTA_S } from "./tiburongota/TiburonGota";
import { TeleCerca, DURACION_TELECERCA_S } from "./telecerca/TeleCerca";
import { CerebroLados, DURACION_CEREBROLADOS_S } from "./cerebrolados/CerebroLados";
import { PlantasVerdes, DURACION_PLANTASVERDES_S } from "./plantasverdes/PlantasVerdes";
import { HongosRed, DURACION_HONGOSRED_S } from "./hongosred/HongosRed";
import { MusgoNorte, DURACION_MUSGONORTE_S } from "./musgonorte/MusgoNorte";
import { PararrayosAtrae, DURACION_PARARRAYOSATRAE_S } from "./pararrayosatrae/PararrayosAtrae";
import { PetroleoPlancton, DURACION_PETROLEOPLANCTON_S } from "./petroleoplancton/PetroleoPlancton";
import { DiamanteArde, DURACION_DIAMANTEARDE_S } from "./diamantearde/DiamanteArde";
import { EstalactitasLentas, DURACION_ESTALACTITASLENTAS_S } from "./estalactitaslentas/EstalactitasLentas";
import { MarMuerto, DURACION_MARMUERTO_S } from "./marmuerto/MarMuerto";
import { OlasEnergia, DURACION_OLASENERGIA_S } from "./olasenergia/OlasEnergia";
import { OjoHuracan, DURACION_OJOHURACAN_S } from "./ojohuracan/OjoHuracan";
import { TornadoNace, DURACION_TORNADONACE_S } from "./tornadonace/TornadoNace";
import { NieveBlanca, DURACION_NIEVEBLANCA_S } from "./nieveblanca/NieveBlanca";
import { CocoSuero, DURACION_COCOSUERO_S } from "./cocosuero/CocoSuero";
import { TitanicInsumergible, DURACION_TITANICINSUMERGIBLE_S } from "./titanicinsumergible/TitanicInsumergible";
import { PizzaMargarita, DURACION_PIZZAMARGARITA_S } from "./pizzamargarita/PizzaMargarita";
import { RelojDerecha, DURACION_RELOJDERECHA_S } from "./relojderecha/RelojDerecha";
import { SandwichConde, DURACION_SANDWICHCONDE_S } from "./sandwichconde/SandwichConde";
import { OkOrigen, DURACION_OKORIGEN_S } from "./okorigen/OkOrigen";
import { Cuarentena40, DURACION_CUARENTENA40_S } from "./cuarentena40/Cuarentena40";
import { SapoVerrugas, DURACION_SAPOVERRUGAS_S } from "./sapoverrugas/SapoVerrugas";
import { PajaritoRechazo, DURACION_PAJARITORECHAZO_S } from "./pajaritorechazo/PajaritoRechazo";
import { DodoExtinto, DURACION_DODOEXTINTO_S } from "./dodoextinto/DodoExtinto";
import { TrexBrazos, DURACION_TREXBRAZOS_S } from "./trexbrazos/TrexBrazos";
import { DinosaurioPlumas, DURACION_DINOSAURIOPLUMAS_S } from "./dinosaurioplumas/DinosaurioPlumas";
import { GladiadoresCebada, DURACION_GLADIADORESCEBADA_S } from "./gladiadorescebada/GladiadoresCebada";
import { ColiseoNaval, DURACION_COLISEONAVAL_S } from "./coliseonaval/ColiseoNaval";
import { SalSalario, DURACION_SALSALARIO_S } from "./salsalario/SalSalario";
import { RosaNinos, DURACION_ROSANINOS_S } from "./rosaninos/RosaNinos";
import { TaconesHombres, DURACION_TACONESHOMBRES_S } from "./taconeshombres/TaconesHombres";
import { CorbataCroatas, DURACION_CORBATACROATAS_S } from "./corbatacroatas/CorbataCroatas";
import { TenedorEscandalo, DURACION_TENEDORESCANDALO_S } from "./tenedorescandalo/TenedorEscandalo";
import { JupiterEscudo, DURACION_JUPITERESCUDO_S } from "./jupiterescudo/JupiterEscudo";
import { CaptchaHumano, DURACION_CAPTCHAHUMANO_S } from "./captchahumano/CaptchaHumano";
import { CablesSubmarinos, DURACION_CABLESSUBMARINOS_S } from "./cablessubmarinos/CablesSubmarinos";
import { WifiMicroondas, DURACION_WIFIMICROONDAS_S } from "./wifimicroondas/WifiMicroondas";
import { TomateFruta, DURACION_TOMATEFRUTA_S } from "./tomatefruta/TomateFruta";
import { QuesoAzul, DURACION_QUESOAZUL_S } from "./quesoazul/QuesoAzul";
import { PanMoho, DURACION_PANMOHO_S } from "./panmoho/PanMoho";
import { AjoAliento, DURACION_AJOALIENTO_S } from "./ajoaliento/AjoAliento";
import { ArrozLavar, DURACION_ARROZLAVAR_S } from "./arrozlavar/ArrozLavar";
import { LecheDesborda, DURACION_LECHEDESBORDA_S } from "./lechedesborda/LecheDesborda";
import { ExtintorCo2, DURACION_EXTINTORCO2_S } from "./extintorco2/ExtintorCo2";
import { VelaSoplar, DURACION_VELASOPLAR_S } from "./velasoplar/VelaSoplar";
import { ToqueEstatica, DURACION_TOQUEESTATICA_S } from "./toqueestatica/ToqueEstatica";
import { HervirEverest, DURACION_HERVIREVEREST_S } from "./hervireverest/HervirEverest";
import { CortinaDucha, DURACION_CORTINADUCHA_S } from "./cortinaducha/CortinaDucha";
import { EratostenesSombra, DURACION_ERATOSTENESSOMBRA_S } from "./eratostenessombra/EratostenesSombra";
import { LuzSolViaje, DURACION_LUZSOLVIAJE_S } from "./luzsolviaje/LuzSolViaje";
import { UranoLado, DURACION_URANOLADO_S } from "./uranolado/UranoLado";
import { AstronautaDuerme, DURACION_ASTRONAUTADUERME_S } from "./astronautaduerme/AstronautaDuerme";
import { EspacioSilencio, DURACION_ESPACIOSILENCIO_S } from "./espaciosilencio/EspacioSilencio";
import { PiranaMito, DURACION_PIRANAMITO_S } from "./piranamito/PiranaMito";
import { LoboLuna, DURACION_LOBOLUNA_S } from "./loboluna/LoboLuna";
import { ZorroNorte, DURACION_ZORRONORTE_S } from "./zorronorte/ZorroNorte";
import { TigreNaranja, DURACION_TIGRENARANJA_S } from "./tigrenaranja/TigreNaranja";
import { AnguilaElectrica, DURACION_ANGUILAELECTRICA_S } from "./anguilaelectrica/AnguilaElectrica";
import { PezDuerme, DURACION_PEZDUERME_S } from "./pezduerme/PezDuerme";
import { PatoMoja, DURACION_PATOMOJA_S } from "./patomoja/PatoMoja";
import { CerdoBarro, DURACION_CERDOBARRO_S } from "./cerdobarro/CerdoBarro";
import { CaballoPie, DURACION_CABALLOPIE_S } from "./caballopie/CaballoPie";
import { CangrejoLado, DURACION_CANGREJOLADO_S } from "./cangrejolado/CangrejoLado";
import { CaracolNavaja, DURACION_CARACOLNAVAJA_S } from "./caracolnavaja/CaracolNavaja";
import { MurcielagoColgado, DURACION_MURCIELAGOCOLGADO_S } from "./murcielagocolgado/MurcielagoColgado";
import { BallenaCanto, DURACION_BALLENACANTO_S } from "./ballenacanto/BallenaCanto";
import { TiburonNadar, DURACION_TIBURONNADAR_S } from "./tiburonnadar/TiburonNadar";
import { PulpoBrazos, DURACION_PULPOBRAZOS_S } from "./pulpobrazos/PulpoBrazos";
import { OsoHiberna, DURACION_OSOHIBERNA_S } from "./osohiberna/OsoHiberna";
import { GatoAgua, DURACION_GATOAGUA_S } from "./gatoagua/GatoAgua";
import { PupilaGato, DURACION_PUPILAGATO_S } from "./pupilagato/PupilaGato";
import { PerroLadea, DURACION_PERROLADEA_S } from "./perroladea/PerroLadea";
import { MapacheLava, DURACION_MAPACHELAVA_S } from "./mapachelava/MapacheLava";
import { MaseteroFuerte, DURACION_MASETEROFUERTE_S } from "./maseterofuerte/MaseteroFuerte";
import { ParpadeoOscuro, DURACION_PARPADEOOSCURO_S } from "./parpadeooscuro/ParpadeoOscuro";
import { CalvicieLados, DURACION_CALVICIELADOS_S } from "./calvicielados/CalvicieLados";
import { CalambrePlatano, DURACION_CALAMBREPLATANO_S } from "./calambreplatano/CalambrePlatano";
import { CegueraNieve, DURACION_CEGUERANIEVE_S } from "./cegueranieve/CegueraNieve";
import { MalAltura, DURACION_MALALTURA_S } from "./malaltura/MalAltura";
import { DientesSensibles, DURACION_DIENTESSENSIBLES_S } from "./dientessensibles/DientesSensibles";
import { PapilasRenuevan, DURACION_PAPILASRENUEVAN_S } from "./papilasrenuevan/PapilasRenuevan";
import { CerumenTipos, DURACION_CERUMENTIPOS_S } from "./cerumentipos/CerumenTipos";
import { CerebroDolor, DURACION_CEREBRODOLOR_S } from "./cerebrodolor/CerebroDolor";
import { SonrisaFalsa, DURACION_SONRISAFALSA_S } from "./sonrisafalsa/SonrisaFalsa";
import { OjoMegapixeles, DURACION_OJOMEGAPIXELES_S } from "./ojomegapixeles/OjoMegapixeles";
import { PiesOlor, DURACION_PIESOLOR_S } from "./piesolor/PiesOlor";
import { BacteriasHumano, DURACION_BACTERIASHUMANO_S } from "./bacteriashumano/BacteriasHumano";
import { AcarosCara, DURACION_ACAROSCARA_S } from "./acaroscara/AcarosCara";
import { PolvoPiel, DURACION_POLVOPIEL_S } from "./polvopiel/PolvoPiel";
import { EstomagoAcido, DURACION_ESTOMAGOACIDO_S } from "./estomagoacido/EstomagoAcido";
import { GrasaRespiras, DURACION_GRASARESPIRAS_S } from "./grasarespiras/GrasaRespiras";
import { EstriboOido, DURACION_ESTRIBOOIDO_S } from "./estribooido/EstriboOido";
import { ChicleSabor, DURACION_CHICLESABOR_S } from "./chiclesabor/ChicleSabor";
import { PiscinaOjos, DURACION_PISCINAOJOS_S } from "./piscinaojos/PiscinaOjos";
import { YemaAmarilla, DURACION_YEMAAMARILLA_S } from "./yemaamarilla/YemaAmarilla";
import { PeloBrazos, DURACION_PELOBRAZOS_S } from "./pelobrazos/PeloBrazos";
import { TeteraSilba, DURACION_TETERASILBA_S } from "./teterasilba/TeteraSilba";
import { PulpoTinta, DURACION_PULPOTINTA_S } from "./pulpotinta/PulpoTinta";
import { PanLevadura, DURACION_PANLEVADURA_S } from "./panlevadura/PanLevadura";
import { PerroVueltas, DURACION_PERROVUELTAS_S } from "./perrovueltas/PerroVueltas";
import { GatoAmasa, DURACION_GATOAMASA_S } from "./gatoamasa/GatoAmasa";
import { ManiLegumbre, DURACION_MANILEGUMBRE_S } from "./manilegumbre/ManiLegumbre";
import { FlorCadaver, DURACION_FLORCADAVER_S } from "./florcadaver/FlorCadaver";
import { CactusEspinas, DURACION_CACTUSESPINAS_S } from "./cactusespinas/CactusEspinas";
import { ArbolAnillos, DURACION_ARBOLANILLOS_S } from "./arbolanillos/ArbolAnillos";
import { LlantaNegra, DURACION_LLANTANEGRA_S } from "./llantanegra/LlantaNegra";
import { BiciEquilibrio, DURACION_BICIEQUILIBRIO_S } from "./biciequilibrio/BiciEquilibrio";
import { AvionBlanco, DURACION_AVIONBLANCO_S } from "./avionblanco/AvionBlanco";
import { CancelacionRuido, DURACION_CANCELACIONRUIDO_S } from "./cancelacionruido/CancelacionRuido";
import { PantallaTactil, DURACION_PANTALLATACTIL_S } from "./pantallatactil/PantallaTactil";
import { BluetoothNombre, DURACION_BLUETOOTHNOMBRE_S } from "./bluetoothnombre/BluetoothNombre";
import { BateriaFrio, DURACION_BATERIAFRIO_S } from "./bateriafrio/BateriaFrio";
import { PlatanoClon, DURACION_PLATANOCLON_S } from "./platanoclon/PlatanoClon";
import { BrujulaNorte, DURACION_BRUJULANORTE_S } from "./brujulanorte/BrujulaNorte";
import { MareasLuna, DURACION_MAREASLUNA_S } from "./mareasluna/MareasLuna";
import { TruenoRuge, DURACION_TRUENORUGE_S } from "./truenoruge/TruenoRuge";
import { NubesBlancas, DURACION_NUBESBLANCAS_S } from "./nubesblancas/NubesBlancas";
import { AtardecerRojo, DURACION_ATARDECERROJO_S } from "./atardecerrojo/AtardecerRojo";
import { BurbujaColores, DURACION_BURBUJACOLORES_S } from "./burbujacolores/BurbujaColores";
import { SalHielo, DURACION_SALHIELO_S } from "./salhielo/SalHielo";
import { UnasManchas, DURACION_UNASMANCHAS_S } from "./unasmanchas/UnasManchas";
import { NeveraEnfria, DURACION_NEVERAENFRIA_S } from "./neveraenfria/NeveraEnfria";
import { RocioManana, DURACION_ROCIOMANANA_S } from "./rociomanana/RocioManana";
import { JabonLimpia, DURACION_JABONLIMPIA_S } from "./jabonlimpia/JabonLimpia";
import { PalomitasExplotan, DURACION_PALOMITASEXPLOTAN_S } from "./palomitasexplotan/PalomitasExplotan";
import { PanTostado, DURACION_PANTOSTADO_S } from "./pantostado/PanTostado";
import { LapizPlomo, DURACION_LAPIZPLOMO_S } from "./lapizplomo/LapizPlomo";
import { TulipanBurbuja, DURACION_TULIPANBURBUJA_S } from "./tulipanburbuja/TulipanBurbuja";
import { Maraton42, DURACION_MARATON42_S } from "./maraton42/Maraton42";
import { MedallaOro, DURACION_MEDALLAORO_S } from "./medallaoro/MedallaOro";
import { KetchupMedicina, DURACION_KETCHUPMEDICINA_S } from "./ketchupmedicina/KetchupMedicina";
import { ZanahoriaNaranja, DURACION_ZANAHORIANARANJA_S } from "./zanahorianaranja/ZanahoriaNaranja";
import { SemanaSiete, DURACION_SEMANASIETE_S } from "./semanasiete/SemanaSiete";
import { RamsesPasaporte, DURACION_RAMSESPASAPORTE_S } from "./ramsespasaporte/RamsesPasaporte";
import { TitanLagos, DURACION_TITANLAGOS_S } from "./titanlagos/TitanLagos";
import { JupiterMancha, DURACION_JUPITERMANCHA_S } from "./jupitermancha/JupiterMancha";
import { VacaEstomagos, DURACION_VACAESTOMAGOS_S } from "./vacaestomagos/VacaEstomagos";
import { HuellaLuna, DURACION_HUELLALUNA_S } from "./huellaluna/HuellaLuna";
import { VoyagerDisco, DURACION_VOYAGERDISCO_S } from "./voyagerdisco/VoyagerDisco";
import { LunaDia, DURACION_LUNADIA_S } from "./lunadia/LunaDia";
import { CometaCola, DURACION_COMETACOLA_S } from "./cometacola/CometaCola";
import { EstrellaPolar, DURACION_ESTRELLAPOLAR_S } from "./estrellapolar/EstrellaPolar";
import { PlutonPlaneta, DURACION_PLUTONPLANETA_S } from "./plutonplaneta/PlutonPlaneta";
import { SolBlanco, DURACION_SOLBLANCO_S } from "./solblanco/SolBlanco";
import { OlorEspacio, DURACION_OLORESPACIO_S } from "./olorespacio/OlorEspacio";
import { MarteRojo, DURACION_MARTEROJO_S } from "./marterojo/MarteRojo";
import { TiburonDientes, DURACION_TIBURONDIENTES_S } from "./tiburondientes/TiburonDientes";
import { DelfinNombre, DURACION_DELFINNOMBRE_S } from "./delfinnombre/DelfinNombre";
import { LombrizLluvia, DURACION_LOMBRIZLLUVIA_S } from "./lombrizlluvia/LombrizLluvia";
import { EstrellaMar, DURACION_ESTRELLAMAR_S } from "./estrellamar/EstrellaMar";
import { KoalaDuerme, DURACION_KOALADUERME_S } from "./koaladuerme/KoalaDuerme";
import { PandaBambu, DURACION_PANDABAMBU_S } from "./pandabambu/PandaBambu";
import { SerpienteLengua, DURACION_SERPIENTELENGUA_S } from "./serpientelengua/SerpienteLengua";
import { CamaleonColor, DURACION_CAMALEONCOLOR_S } from "./camaleoncolor/CamaleonColor";
import { BuhoCabeza, DURACION_BUHOCABEZA_S } from "./buhocabeza/BuhoCabeza";
import { MielEterna, DURACION_MIELETERNA_S } from "./mieleterna/MielEterna";
import { HormigaFuerza, DURACION_HORMIGAFUERZA_S } from "./hormigafuerza/HormigaFuerza";
import { PerroNariz, DURACION_PERRONARIZ_S } from "./perronariz/PerroNariz";
import { PerroPasto, DURACION_PERROPASTO_S } from "./perropasto/PerroPasto";
import { GatoLeche, DURACION_GATOLECHE_S } from "./gatoleche/GatoLeche";
import { GatoBigotes, DURACION_GATOBIGOTES_S } from "./gatobigotes/GatoBigotes";
import { LoroHabla, DURACION_LOROHABLA_S } from "./lorohabla/LoroHabla";
import { CaballitoMar, DURACION_CABALLITOMAR_S } from "./caballitomar/CaballitoMar";
import { PezPayaso, DURACION_PEZPAYASO_S } from "./pezpayaso/PezPayaso";
import { FlamencoPata, DURACION_FLAMENCOPATA_S } from "./flamencopata/FlamencoPata";
import { ModorraComer, DURACION_MODORRACOMER_S } from "./modorracomer/ModorraComer";
import { MariposasEstomago, DURACION_MARIPOSASESTOMAGO_S } from "./mariposasestomago/MariposasEstomago";
import { Fiebre, DURACION_FIEBRE_S } from "./fiebre/Fiebre";
import { MocoFrio, DURACION_MOCOFRIO_S } from "./mocofrio/MocoFrio";
import { Laganas, DURACION_LAGANAS_S } from "./laganas/Laganas";
import { EstornudoSol, DURACION_ESTORNUDOSOL_S } from "./estornudosol/EstornudoSol";
import { ParalisisSueno, DURACION_PARALISISSUENO_S } from "./paralisissueno/ParalisisSueno";
import { OlvidarSuenos, DURACION_OLVIDARSUENOS_S } from "./olvidarsuenos/OlvidarSuenos";
import { Ojeras, DURACION_OJERAS_S } from "./ojeras/Ojeras";
import { Hoyuelos, DURACION_HOYUELOS_S } from "./hoyuelos/Hoyuelos";
import { Agujetas, DURACION_AGUJETAS_S } from "./agujetas/Agujetas";
import { MeniqueGolpe, DURACION_MENIQUEGOLPE_S } from "./meniquegolpe/MeniqueGolpe";
import { HormigaZombi, DURACION_HORMIGAZOMBI_S } from "./hormigazombi/HormigaZombi";
import { VidrioTemplado, DURACION_VIDRIOTEMPLADO_S } from "./vidriotemplado/VidrioTemplado";
import { ChocolateBlanco, DURACION_CHOCOLATEBLANCO_S } from "./chocolateblanco/ChocolateBlanco";
import { Atrapamoscas, DURACION_ATRAPAMOSCAS_S } from "./atrapamoscas/Atrapamoscas";
import { HongoGigante, DURACION_HONGOGIGANTE_S } from "./hongogigante/HongoGigante";
import { PlantasGritan, DURACION_PLANTASGRITAN_S } from "./plantasgritan/PlantasGritan";
import { PlatanoRadiactivo, DURACION_PLATANORADIACTIVO_S } from "./platanoradiactivo/PlatanoRadiactivo";
import { LluviaDiamantes, DURACION_LLUVIADIAMANTES_S } from "./lluviadiamantes/LluviaDiamantes";
import { SaturnoFlota, DURACION_SATURNOFLOTA_S } from "./saturnoflota/SaturnoFlota";
import { GotaRupert, DURACION_GOTARUPERT_S } from "./gotarupert/GotaRupert";
import { UvaPlasma, DURACION_UVAPLASMA_S } from "./uvaplasma/UvaPlasma";
import { TeclasFJ, DURACION_TECLASFJ_S } from "./teclasfj/TeclasFJ";
import { BotonesCamisa, DURACION_BOTONESCAMISA_S } from "./botonescamisa/BotonesCamisa";
import { EspejoAscensor, DURACION_ESPEJOASCENSOR_S } from "./espejoascensor/EspejoAscensor";
import { Anticitera, DURACION_ANTICITERA_S } from "./anticitera/Anticitera";
import { FuegoGriego, DURACION_FUEGOGRIEGO_S } from "./fuegogriego/FuegoGriego";
import { TormentaSolar, DURACION_TORMENTASOLAR_S } from "./tormentasolar/TormentaSolar";
import { Tunguska, DURACION_TUNGUSKA_S } from "./tunguska/Tunguska";
import { Krakatoa, DURACION_KRAKATOA_S } from "./krakatoa/Krakatoa";
import { AnoSinVerano, DURACION_ANOSINVERANO_S } from "./anosinverano/AnoSinVerano";
import { BombillaCentenaria, DURACION_BOMBILLACENTENARIA_S } from "./bombillacentenaria/BombillaCentenaria";
import { PhineasGage, DURACION_PHINEASGAGE_S } from "./phineasgage/PhineasGage";
import { EdisonBombilla, DURACION_EDISONBOMBILLA_S } from "./edisonbombilla/EdisonBombilla";
import { NewtonManzana, DURACION_NEWTONMANZANA_S } from "./newtonmanzana/NewtonManzana";
import { DoncellaHierro, DURACION_DONCELLAHIERRO_S } from "./doncellahierro/DoncellaHierro";
import { GuerraCorta, DURACION_GUERRACORTA_S } from "./guerracorta/GuerraCorta";
import { MamutPiramides, DURACION_MAMUTPIRAMIDES_S } from "./mamutpiramides/MamutPiramides";
import { TiburonArboles, DURACION_TIBURONARBOLES_S } from "./tiburonarboles/TiburonArboles";
import { OxfordAztecas, DURACION_OXFORDAZTECAS_S } from "./oxfordaztecas/OxfordAztecas";
import { CleopatraTiempo, DURACION_CLEOPATRATIEMPO_S } from "./cleopatratiempo/CleopatraTiempo";
import { BallenaExplota, DURACION_BALLENAEXPLOTA_S } from "./ballenaexplota/BallenaExplota";
import { AbejaBaile, DURACION_ABEJABAILE_S } from "./abejabaile/AbejaBaile";
import { ArdillaBellotas, DURACION_ARDILLABELLOTAS_S } from "./ardillabellotas/ArdillaBellotas";
import { GalloCanta, DURACION_GALLOCANTA_S } from "./gallocanta/GalloCanta";
import { LombrizCortada, DURACION_LOMBRIZCORTADA_S } from "./lombrizcortada/LombrizCortada";
import { MoscaPatas, DURACION_MOSCAPATAS_S } from "./moscapatas/MoscaPatas";
import { HipopotamoSudor, DURACION_HIPOPOTAMOSUDOR_S } from "./hipopotamosudor/HipopotamoSudor";
import { ElefantePies, DURACION_ELEFANTEPIES_S } from "./elefantepies/ElefantePies";
import { KoalaHuellas, DURACION_KOALAHUELLAS_S } from "./koalahuellas/KoalaHuellas";
import { Ornitorrinco, DURACION_ORNITORRINCO_S } from "./ornitorrinco/Ornitorrinco";
import { CamaronMantis, DURACION_CAMARONMANTIS_S } from "./camaronmantis/CamaronMantis";
import { NarvalColmillo, DURACION_NARVALCOLMILLO_S } from "./narvalcolmillo/NarvalColmillo";
import { LapaDientes, DURACION_LAPADIENTES_S } from "./lapadientes/LapaDientes";
import { PerroCola, DURACION_PERROCOLA_S } from "./perrocola/PerroCola";
import { GatoCajas, DURACION_GATOCAJAS_S } from "./gatocajas/GatoCajas";
import { FrioResfriado, DURACION_FRIORESFRIADO_S } from "./frioresfriado/FrioResfriado";
import { AzucarNinos, DURACION_AZUCARNINOS_S } from "./azucarninos/AzucarNinos";
import { OchoVasos, DURACION_OCHOVASOS_S } from "./ochovasos/OchoVasos";
import { PecasSol, DURACION_PECASSOL_S } from "./pecassol/PecasSol";
import { MoretonColores, DURACION_MORETONCOLORES_S } from "./moretoncolores/MoretonColores";
import { LenguaMapa, DURACION_LENGUAMAPA_S } from "./lenguamapa/LenguaMapa";
import { FuerzaHisterica, DURACION_FUERZAHISTERICA_S } from "./fuerzahisterica/FuerzaHisterica";
import { MareoVueltas, DURACION_MAREOVUELTAS_S } from "./mareovueltas/MareoVueltas";
import { PiernaDormida, DURACION_PIERNADORMIDA_S } from "./piernadormida/PiernaDormida";
import { CebollaLlorar, DURACION_CEBOLLALLORAR_S } from "./cebollallorar/CebollaLlorar";
import { ParpadoTiembla, DURACION_PARPADOTIEMBLA_S } from "./parpadotiembla/ParpadoTiembla";
import { CanasEstres, DURACION_CANASESTRES_S } from "./canasestres/CanasEstres";
import { SacudidaSueno, DURACION_SACUDIDASUENO_S } from "./sacudidasueno/SacudidaSueno";
import { EscalofrioPis, DURACION_ESCALOFRIOPIS_S } from "./escalofriopis/EscalofrioPis";
import { OrejasCalientes, DURACION_OREJASCALIENTES_S } from "./orejascalientes/OrejasCalientes";
import { OirTemperatura, DURACION_OIRTEMPERATURA_S } from "./oirtemperatura/OirTemperatura";
import { PalomasMisiles, DURACION_PALOMASMISILES_S } from "./palomasmisiles/PalomasMisiles";
import { DiasPerdidos, DURACION_DIASPERDIDOS_S } from "./diasperdidos/DiasPerdidos";
import { MelazaBoston, DURACION_MELAZABOSTON_S } from "./melazaboston/MelazaBoston";
import { PlagaBaile, DURACION_PLAGABAILE_S } from "./plagabaile/PlagaBaile";
import { GuerraEmus, DURACION_GUERRAEMUS_S } from "./guerraemus/GuerraEmus";
import { GallinaMike, DURACION_GALLINAMIKE_S } from "./gallinamike/GallinaMike";
import { EfectoMandela, DURACION_EFECTOMANDELA_S } from "./efectomandela/EfectoMandela";
import { TierraPlanaColon, DURACION_TIERRAPLANACOLON_S } from "./tierraplanacolon/TierraPlanaColon";
import { EinsteinReprobo, DURACION_EINSTEINREPROBO_S } from "./einsteinreprobo/EinsteinReprobo";
import { VikingosCuernos, DURACION_VIKINGOSCUERNOS_S } from "./vikingoscuernos/VikingosCuernos";
import { NapoleonBajo, DURACION_NAPOLEONBAJO_S } from "./napoleonbajo/NapoleonBajo";
import { OrejasCrecen, DURACION_OREJASCRECEN_S } from "./orejascrecen/OrejasCrecen";
import { LenguaEnrollar, DURACION_LENGUAENROLLAR_S } from "./lenguaenrollar/LenguaEnrollar";
import { AbejorroVuela, DURACION_ABEJORROVUELA_S } from "./abejorrovuela/AbejorroVuela";
import { PatoEco, DURACION_PATOECO_S } from "./patoeco/PatoEco";
import { PerroSudor, DURACION_PERROSUDOR_S } from "./perrosudor/PerroSudor";
import { Lemmings, DURACION_LEMMINGS_S } from "./lemmings/Lemmings";
import { ElefanteRaton, DURACION_ELEFANTERATON_S } from "./elefanteraton/ElefanteRaton";
import { PeloMojado, DURACION_PELOMOJADO_S } from "./pelomojado/PeloMojado";
import { ComerNadar, DURACION_COMERNADAR_S } from "./comernadar/ComerNadar";
import { HieloCruje, DURACION_HIELOCRUJE_S } from "./hielocruje/HieloCruje";
import { AjoAzul, DURACION_AJOAZUL_S } from "./ajoazul/AjoAzul";
import { ChocolatePerro, DURACION_CHOCOLATEPERRO_S } from "./chocolateperro/ChocolatePerro";
import { QuesoAgujeros, DURACION_QUESOAGUJEROS_S } from "./quesoagujeros/QuesoAgujeros";
import { FresaFalsa, DURACION_FRESAFALSA_S } from "./fresafalsa/FresaFalsa";
import { PlatanoCurvo, DURACION_PLATANOCURVO_S } from "./platanocurvo/PlatanoCurvo";
import { MaizPelos, DURACION_MAIZPELOS_S } from "./maizpelos/MaizPelos";
import { AceiteSalta, DURACION_ACEITESALTA_S } from "./aceitesalta/AceiteSalta";
import { HuevoFlota, DURACION_HUEVOFLOTA_S } from "./huevoflota/HuevoFlota";
import { Caida10km, DURACION_CAIDA10KM_S } from "./caida10km/Caida10km";
import { AguaMarBeber, DURACION_AGUAMARBEBER_S } from "./aguamarbeber/AguaMarBeber";
import { Oxigeno5s, DURACION_OXIGENO5S_S } from "./oxigeno5s/Oxigeno5s";
import { SillaGas, DURACION_SILLAGAS_S } from "./sillagas/SillaGas";
import { ImanNevera, DURACION_IMANNEVERA_S } from "./imannevera/ImanNevera";
import { FrascoTapa, DURACION_FRASCOTAPA_S } from "./frascotapa/FrascoTapa";
import { TenisOjal, DURACION_TENISOJAL_S } from "./tenisojal/TenisOjal";
import { JeanBolsillo, DURACION_JEANBOLSILLO_S } from "./jeanbolsillo/JeanBolsillo";
import { BoliTapa, DURACION_BOLITAPA_S } from "./bolitapa/BoliTapa";
import { AnillaLata, DURACION_ANILLALATA_S } from "./anillalata/AnillaLata";
import { PinoInvierno, DURACION_PINOINVIERNO_S } from "./pinoinvierno/PinoInvierno";
import { BengalaChispas, DURACION_BENGALACHISPAS_S } from "./bengalachispas/BengalaChispas";
import { RenosOjos, DURACION_RENOSOJOS_S } from "./renosojos/RenosOjos";
import { FuegosColores, DURACION_FUEGOSCOLORES_S } from "./fuegoscolores/FuegosColores";
import { Nochebuena, DURACION_NOCHEBUENA_S } from "./nochebuena/Nochebuena";
import { LucesNavidad, DURACION_LUCESNAVIDAD_S } from "./lucesnavidad/LucesNavidad";
import { OjosRojosFoto, DURACION_OJOSROJOSFOTO_S } from "./ojosrojosfoto/OjosRojosFoto";
import { Zurdos, DURACION_ZURDOS_S } from "./zurdos/Zurdos";
import { OmbligoPelusa, DURACION_OMBLIGOPELUSA_S } from "./ombligopelusa/OmbligoPelusa";
import { CosquillasSolo, DURACION_COSQUILLASSOLO_S } from "./cosquillassolo/CosquillasSolo";
import { RayoVerde, DURACION_RAYOVERDE_S } from "./rayoverde/RayoVerde";
import { RelampagoVolcan, DURACION_RELAMPAGOVOLCAN_S } from "./relampagovolcan/RelampagoVolcan";
import { CoposSeis, DURACION_COPOSSEIS_S } from "./coposseis/CoposSeis";
import { NieveSilencio, DURACION_NIEVESILENCIO_S } from "./nievesilencio/NieveSilencio";
import { GpsRelatividad, DURACION_GPSRELATIVIDAD_S } from "./gpsrelatividad/GpsRelatividad";
import { CieloOscuro, DURACION_CIELOOSCURO_S } from "./cielooscuro/CieloOscuro";
import { ElefanteSalta, DURACION_ELEFANTESALTA_S } from "./elefantesalta/ElefanteSalta";
import { KiwiHuevo, DURACION_KIWIHUEVO_S } from "./kiwihuevo/KiwiHuevo";
import { CocodriloLagrimas, DURACION_COCODRILOLAGRIMAS_S } from "./cocodrilolagrim/CocodriloLagrimas";
import { CuervosCaras, DURACION_CUERVOSCARAS_S } from "./cuervoscaras/CuervosCaras";
import { HormigasBalsa, DURACION_HORMIGASBALSA_S } from "./hormigasbalsa/HormigasBalsa";
import { NutriasManos, DURACION_NUTRIASMANOS_S } from "./nutriasmanos/NutriasManos";
import { RanaCongelada, DURACION_RANACONGELADA_S } from "./ranacongelada/RanaCongelada";
import { Fugu, DURACION_FUGU_S } from "./fugu/Fugu";
import { BambuCrece, DURACION_BAMBUCRECE_S } from "./bambucrece/BambuCrece";
import { SecuoyaFuego, DURACION_SECUOYAFUEGO_S } from "./secuoyafuego/SecuoyaFuego";
import { ArbolDragon, DURACION_ARBOLDRAGON_S } from "./arboldragon/ArbolDragon";
import { BosqueTorcido, DURACION_BOSQUETORCIDO_S } from "./bosquetorcido/BosqueTorcido";
import { Derinkuyu, DURACION_DERINKUYU_S } from "./derinkuyu/Derinkuyu";
import { MoaiCaminan, DURACION_MOAICAMINAN_S } from "./moaicaminan/MoaiCaminan";
import { NazcaLineas, DURACION_NAZCALINEAS_S } from "./nazcalineas/NazcaLineas";
import { ChichenEco, DURACION_CHICHENECO_S } from "./chicheneco/ChichenEco";
import { LluviaPeces, DURACION_LLUVIAPECES_S } from "./lluviapeces/LluviaPeces";
import { IslaSerpientes, DURACION_ISLASERPIENTES_S } from "./islaserpientes/IslaSerpientes";
import { OjoSahara, DURACION_OJOSAHARA_S } from "./ojosahara/OjoSahara";
import { LagoNyos, DURACION_LAGONYOS_S } from "./lagonyos/LagoNyos";
import { RioHierve, DURACION_RIOHIERVE_S } from "./riohierve/RioHierve";
import { LamerRocas, DURACION_LAMERROCAS_S } from "./lamerrocas/LamerRocas";
import { CucharaSal, DURACION_CUCHARASAL_S } from "./cucharasal/CucharaSal";
import { PatitosFila, DURACION_PATITOSFILA_S } from "./patitosfila/PatitosFila";
import { TruchaMuerta, DURACION_TRUCHAMUERTA_S } from "./truchamuerta/TruchaMuerta";
import { MaydaySos, DURACION_MAYDAYSOS_S } from "./maydaysos/MaydaySos";
import { SesentaMinutos, DURACION_SESENTAMINUTOS_S } from "./sesentaminutos/SesentaMinutos";
import { PilotosComida, DURACION_PILOTOSCOMIDA_S } from "./pilotoscomida/PilotosComida";
import { ParacaidasAvion, DURACION_PARACAIDASAVION_S } from "./paracaidasavion/ParacaidasAvion";
import { QuirofanoVerde, DURACION_QUIROFANOVERDE_S } from "./quirofanoverde/QuirofanoVerde";
import { Momias, DURACION_MOMIAS_S } from "./momias/Momias";
import { CarreteraMusical, DURACION_CARRETERAMUSICAL_S } from "./carreteramusical/CarreteraMusical";
import { ShinkansenPajaro, DURACION_SHINKANSENPAJARO_S } from "./shinkansenpajaro/ShinkansenPajaro";
import { BurjViento, DURACION_BURJVIENTO_S } from "./burjviento/BurjViento";
import { AislamientoSismico, DURACION_AISLAMIENTOSISMICO_S } from "./aislamientosismi/AislamientoSismico";
import { MachuPicchu, DURACION_MACHUPICCHU_S } from "./machupicchu/MachuPicchu";
import { PiramidesArena, DURACION_PIRAMIDESARENA_S } from "./piramidesarena/PiramidesArena";
import { EiffelCrece, DURACION_EIFFELCRECE_S } from "./eiffelcrece/EiffelCrece";
import { AmsterdamCasas, DURACION_AMSTERDAMCASAS_S } from "./amsterdamcasas/AmsterdamCasas";
import { HolandaMar, DURACION_HOLANDAMAR_S } from "./holandamar/HolandaMar";
import { VeneciaPilotes, DURACION_VENECIAPILOTES_S } from "./veneciapilotes/VeneciaPilotes";
import { CdmxHunde, DURACION_CDMXHUNDE_S } from "./cdmxhunde/CdmxHunde";
import { ArenaPie, DURACION_ARENAPIE_S } from "./arenapie/ArenaPie";
import { MarSalado, DURACION_MARSALADO_S } from "./marsalado/MarSalado";
import { ArcoirisCirculo, DURACION_ARCOIRISCIRCULO_S } from "./arcoiriscirculo/ArcoirisCirculo";
import { GranizoGigante, DURACION_GRANIZOGIGANTE_S } from "./granizogigante/GranizoGigante";
import { LunaSangre, DURACION_LUNASANGRE_S } from "./lunasangre/LunaSangre";
import { MeteoritoFrio, DURACION_METEORITOFRIO_S } from "./meteoritofrio/MeteoritoFrio";
import { BasuraEspacial, DURACION_BASURAESPACIAL_S } from "./basuraespacial/BasuraEspacial";
import { CoheteEcuador, DURACION_COHETEECUADOR_S } from "./coheteecuador/CoheteEcuador";
import { Eclipse2027, DURACION_ECLIPSE2027_S } from "./eclipse2027/Eclipse2027";
import { EstrellaMuerta, DURACION_ESTRELLAMUERTA_S } from "./estrellamuerta/EstrellaMuerta";
import { MontanaFrio, DURACION_MONTANAFRIO_S } from "./montanafrio/MontanaFrio";
import { OrinaEspacio, DURACION_ORINAESPACIO_S } from "./orinaespacio/OrinaEspacio";
import { HormigaAgricultora, DURACION_HORMIGAAGRICULTO_S } from "./hormigaagriculto/HormigaAgricultora";
import { DelfinRosado, DURACION_DELFINROSADO_S } from "./delfinrosado/DelfinRosado";
import { Perezoso, DURACION_PEREZOSO_S } from "./perezoso/Perezoso";
import { Arbol40Frutas, DURACION_ARBOL40FRUTAS_S } from "./arbol40frutas/Arbol40Frutas";
import { FrijolSaltarin, DURACION_FRIJOLSALTARIN_S } from "./frijolsaltarin/FrijolSaltarin";
import { ColMofeta, DURACION_COLMOFETA_S } from "./colmofeta/ColMofeta";
import { LenguaRana, DURACION_LENGUARANA_S } from "./lenguarana/LenguaRana";
import { Capullo, DURACION_CAPULLO_S } from "./capullo/Capullo";
import { DienteLeon, DURACION_DIENTELEON_S } from "./dienteleon/DienteLeon";
import { PepinoExplosivo, DURACION_PEPINOEXPLOSIVO_S } from "./pepinoexplosivo/PepinoExplosivo";
import { GatoPepino, DURACION_GATOPEPINO_S } from "./gatopepino/GatoPepino";
import { SalmonRio, DURACION_SALMONRIO_S } from "./salmonrio/SalmonRio";
import { PezSangreTransparente, DURACION_PEZSANGRETRANSPA_S } from "./pezsangretranspa/PezSangreTransparente";
import { AranaRed, DURACION_ARANARED_S } from "./aranared/AranaRed";
import { HormigaCaida, DURACION_HORMIGACAIDA_S } from "./hormigacaida/HormigaCaida";
import { TortugaCloaca, DURACION_TORTUGACLOACA_S } from "./tortugacloaca/TortugaCloaca";
import { TorresViento, DURACION_TORRESVIENTO_S } from "./torresviento/TorresViento";
import { TerremotoChile, DURACION_TERREMOTOCHILE_S } from "./terremotochile/TerremotoChile";
import { ElNino, DURACION_ELNINO_S } from "./elnino/ElNino";
import { PueblosBlancos, DURACION_PUEBLOSBLANCOS_S } from "./pueblosblancos/PueblosBlancos";
import { EspejosPueblo, DURACION_ESPEJOSPUEBLO_S } from "./espejospueblo/EspejosPueblo";
import { PanVolcan, DURACION_PANVOLCAN_S } from "./panvolcan/PanVolcan";
import { Lencois, DURACION_LENCOIS_S } from "./lencois/Lencois";
import { RioTinto, DURACION_RIOTINTO_S } from "./riotinto/RioTinto";
import { MetanoHielo, DURACION_METANOHIELO_S } from "./metanohielo/MetanoHielo";
import { DesiertoFlorido, DURACION_DESIERTOFLORIDO_S } from "./desiertoflorido/DesiertoFlorido";
import { CenoteRio, DURACION_CENOTERIO_S } from "./cenoterio/CenoteRio";
import { OlorNuevo, DURACION_OLORNUEVO_S } from "./olornuevo/OlorNuevo";
import { ParedMueve, DURACION_PAREDMUEVE_S } from "./paredmueve/ParedMueve";
import { VestidoAzul, DURACION_VESTIDOAZUL_S } from "./vestidoazul/VestidoAzul";
import { MesasIguales, DURACION_MESASIGUALES_S } from "./mesasiguales/MesasIguales";
import { OjosBebes, DURACION_OJOSBEBES_S } from "./ojosbebes/OjosBebes";
import { RemolachaOrina, DURACION_REMOLACHAORINA_S } from "./remolachaorina/RemolachaOrina";
import { EsparragoOrina, DURACION_ESPARRAGOORINA_S } from "./esparragoorina/EsparragoOrina";
import { CacioPepe, DURACION_CACIOPEPE_S } from "./caciopepe/CacioPepe";
import { HuevoEquinoccio, DURACION_HUEVOEQUINOCCIO_S } from "./huevoequinoccio/HuevoEquinoccio";
import { PerroNorte, DURACION_PERRONORTE_S } from "./perronorte/PerroNorte";
import { LagoRosa, DURACION_LAGOROSA_S } from "./lagorosa/LagoRosa";
import { TecladoQwerty, DURACION_TECLADO_QWERTY_S } from "./qwerty/TecladoQwerty";
import { SalidaVerde, DURACION_SALIDA_VERDE_S } from "./salidaverde/SalidaVerde";
import { ConcretoRomano, DURACION_CONCRETO_ROMANO_S } from "./concretoromano/ConcretoRomano";
import { Bisiesto, DURACION_BISIESTO_S } from "./bisiesto/Bisiesto";
import { CieloVioleta, DURACION_CIELO_VIOLETA_S } from "./cieloviol/CieloVioleta";
import { VenusDia, DURACION_VENUS_DIA_S } from "./venusdia/VenusDia";
import { PlumaMartillo, DURACION_PLUMA_MARTILLO_S } from "./plumamartillo/PlumaMartillo";
import { LlorarEspacio, DURACION_LLORAR_ESPACIO_S } from "./llorarespacio/LlorarEspacio";
import { MariposaMonarca, DURACION_MARIPOSA_MONARCA_S } from "./monarca/MariposaMonarca";
import { OsoPolar, DURACION_OSO_POLAR_S } from "./osopolar/OsoPolar";
import { Colibri, DURACION_COLIBRI_S } from "./colibri/Colibri";
import { Ajolote, DURACION_AJOLOTE_S } from "./ajolote/Ajolote";
import { EscarabajoBombardero, DURACION_ESCARABAJO_BOMBARDERO_S } from "./escarabajo/EscarabajoBombardero";
import { PulgaSalto, DURACION_PULGA_SALTO_S } from "./pulga/PulgaSalto";
import { GeckoTecho, DURACION_GECKO_TECHO_S } from "./gecko/GeckoTecho";
import { AbejaMuere, DURACION_ABEJA_MUERE_S } from "./abejamuere/AbejaMuere";
import { PajarosV, DURACION_PAJAROS_V_S } from "./pajarosv/PajarosV";
import { DelfinDormir, DURACION_DELFIN_DORMIR_S } from "./delfindormir/DelfinDormir";
import { Ronroneo, DURACION_RONRONEO_S } from "./ronroneo/Ronroneo";
import { PinguinoPatas, DURACION_PINGUINO_PATAS_S } from "./pinguino/PinguinoPatas";
import { AbejasHexagono, DURACION_ABEJAS_HEXAGONO_S } from "./abejashex/AbejasHexagono";
import { MedusaInmortal, DURACION_MEDUSA_INMORTAL_S } from "./medusa/MedusaInmortal";
import { Tardigrado, DURACION_TARDIGRADO_S } from "./tardigrado/Tardigrado";
import { Basilisco, DURACION_BASILISCO_S } from "./basilisco/Basilisco";
import { JirafaMareo, DURACION_JIRAFA_MAREO_S } from "./jirafa/JirafaMareo";
import { PulpoCorazones, DURACION_PULPO_CORAZONES_S } from "./pulpo/PulpoCorazones";
import { LuciernagasSincronia, DURACION_LUCIERNAGAS_SINCRONIA_S } from "./luciernagas/LuciernagasSincronia";
import { Cigarras17, DURACION_CIGARRAS_17_S } from "./cigarras/Cigarras17";
import { Yakhchal, DURACION_YAKHCHAL_S } from "./yakhchal/Yakhchal";
import { TunelAzul, DURACION_TUNEL_AZUL_S } from "./tunelazul/TunelAzul";
import { Oymyakon, DURACION_OYMYAKON_S } from "./oymyakon/Oymyakon";
import { Sauna90, DURACION_SAUNA_90_S } from "./sauna/Sauna90";
import { NazareOlas, DURACION_NAZARE_OLAS_S } from "./nazare/NazareOlas";
import { SaharaVerde, DURACION_SAHARA_VERDE_S } from "./saharaverde/SaharaVerde";
import { EverestCrece, DURACION_EVEREST_CRECE_S } from "./everest/EverestCrece";
import { Geiser, DURACION_GEISER_S } from "./geiser/Geiser";
import { BahiaBrilla, DURACION_BAHIA_BRILLA_S } from "./bahiabrilla/BahiaBrilla";
import { CraterDarvaza, DURACION_CRATER_DARVAZA_S } from "./darvaza/CraterDarvaza";
import { GlaciarSangra, DURACION_GLACIAR_SANGRA_S } from "./glaciarsangra/GlaciarSangra";
import { DunasCantan, DURACION_DUNAS_CANTAN_S } from "./dunas/DunasCantan";
import { PeritoMoreno, DURACION_PERITO_MORENO_S } from "./peritomoreno/PeritoMoreno";
import { SaltoAngel, DURACION_SALTO_ANGEL_S } from "./saltoangel/SaltoAngel";
import { Atrapanieblas, DURACION_ATRAPANIEBLAS_S } from "./atrapanieblas/Atrapanieblas";
import { Pororoca, DURACION_POROROCA_S } from "./pororoca/Pororoca";
import { UyuniEspejo, DURACION_UYUNI_ESPEJO_S } from "./uyuni/UyuniEspejo";
import { CanoCristales, DURACION_CANO_CRISTALES_S } from "./canocristales/CanoCristales";
import { LibroViejo, DURACION_LIBRO_VIEJO_S } from "./libroviejo/LibroViejo";
import { LapizEspacio, DURACION_LAPIZ_ESPACIO_S } from "./lapizespacio/LapizEspacio";
import { OrigamiEspacio, DURACION_ORIGAMI_ESPACIO_S } from "./origami/OrigamiEspacio";
import { AguaOxigenada, DURACION_AGUA_OXIGENADA_S } from "./aguaoxigenada/AguaOxigenada";
import { LanaEncoge, DURACION_LANA_ENCOGE_S } from "./lana/LanaEncoge";
import { CablesEnredan, DURACION_CABLES_ENREDAN_S } from "./cables/CablesEnredan";
import { VentiladorDormir, DURACION_VENTILADOR_DORMIR_S } from "./ventilador/VentiladorDormir";
import { CandadoAgujero, DURACION_CANDADO_AGUJERO_S } from "./candadohueco/CandadoAgujero";
import { LucesAvion, DURACION_LUCES_AVION_S } from "./lucesavion/LucesAvion";
import { GloboAerostatico, DURACION_GLOBO_AEROSTATICO_S } from "./globoaero/GloboAerostatico";
import { BalastoVias, DURACION_BALASTO_VIAS_S } from "./balasto/BalastoVias";
import { BulboBarco, DURACION_BULBO_BARCO_S } from "./bulbo/BulboBarco";
import { EstelaAvion, DURACION_ESTELA_AVION_S } from "./estela/EstelaAvion";
import { RelojArena, DURACION_RELOJ_ARENA_S } from "./relojarena/RelojArena";
import { TintaElectronica, DURACION_TINTA_ELECTRONICA_S } from "./tintae/TintaElectronica";
import { Acelerometro, DURACION_ACELEROMETRO_S } from "./acelerometro/Acelerometro";
import { FaceId, DURACION_FACE_ID_S } from "./faceid/FaceId";
import { AzulAntiguo, DURACION_AZUL_ANTIGUO_S } from "./azulantiguo/AzulAntiguo";
import { Pareidolia, DURACION_PAREIDOLIA_S } from "./pareidolia/Pareidolia";
import { ColorMagenta, DURACION_COLOR_MAGENTA_S } from "./magenta/ColorMagenta";
import { Vantablack, DURACION_VANTABLACK_S } from "./vantablack/Vantablack";
import { LunaEnorme, DURACION_LUNA_ENORME_S } from "./lunaenorme/LunaEnorme";
import { VerBajoAgua, DURACION_VER_BAJO_AGUA_S } from "./verbajoagua/VerBajoAgua";
import { RascarPicor, DURACION_RASCAR_PICOR_S } from "./rascar/RascarPicor";
import { VozManana, DURACION_VOZ_MANANA_S } from "./vozmanana/VozManana";
import { HambreEnojo, DURACION_HAMBRE_ENOJO_S } from "./hambre/HambreEnojo";
import { PielGallina, DURACION_PIEL_GALLINA_S } from "./pielgallina/PielGallina";
import { Hipo, DURACION_HIPO_S } from "./hipo/Hipo";
import { UnasDominante, DURACION_UNAS_DOMINANTE_S } from "./unasdom/UnasDominante";
import { TiempoVuela, DURACION_TIEMPO_VUELA_S } from "./tiempovuela/TiempoVuela";
import { CancionPegada, DURACION_CANCION_PEGADA_S } from "./cancion/CancionPegada";
import { OlorCasa, DURACION_OLOR_CASA_S } from "./olorcasa/OlorCasa";
import { DejaVu, DURACION_DEJA_VU_S } from "./dejavu/DejaVu";
import { BostezoContagio, DURACION_BOSTEZO_CONTAGIO_S } from "./bostezo/BostezoContagio";
import { FlatoCorrer, DURACION_FLATO_CORRER_S } from "./flato/FlatoCorrer";
import { VibracionFantasma, DURACION_VIBRACION_FANTASMA_S } from "./vibracion/VibracionFantasma";
import { BaguetteCortes, DURACION_BAGUETTE_CORTES_S } from "./baguette/BaguetteCortes";
import { TeflonPegado, DURACION_TEFLON_PEGADO_S } from "./teflon/TeflonPegado";
import { SinDormir, DURACION_SIN_DORMIR_S } from "./sindormir/SinDormir";
import { Sonambulo, DURACION_SONAMBULO_S } from "./sonambulo/Sonambulo";
import { UnasMuerto, DURACION_UNAS_MUERTO_S } from "./unasmuerto/UnasMuerto";
import { LeerOscuras, DURACION_LEER_OSCURAS_S } from "./leeroscuras/LeerOscuras";
import { CerebroDiez, DURACION_CEREBRO_DIEZ_S } from "./cerebro10/CerebroDiez";
import { CarneRoja, DURACION_CARNE_ROJA_S } from "./carne/CarneRoja";
import { HeladoCastor, DURACION_HELADO_CASTOR_S } from "./castor/HeladoCastor";
import { PerrosColor, DURACION_PERROS_COLOR_S } from "./perroscolor/PerrosColor";
import { FotosLuna, DURACION_FOTOS_LUNA_S } from "./fotosluna/FotosLuna";
import { EstacionNoCae, DURACION_ESTACION_NO_CAE_S } from "./estacioncae/EstacionNoCae";
import { DronGira, DURACION_DRON_GIRA_S } from "./dron/DronGira";
import { Cerillo, DURACION_CERILLO_S } from "./cerillo/Cerillo";
import { CajaNegra, DURACION_CAJA_NEGRA_S } from "./cajanegra/CajaNegra";
import { CodigoBarras, DURACION_CODIGO_BARRAS_S } from "./codigobarras/CodigoBarras";
import { TermoCalor, DURACION_TERMO_CALOR_S } from "./termo/TermoCalor";
import { Velcro, DURACION_VELCRO_S } from "./velcro/Velcro";
import { OlorLluvia, DURACION_OLOR_LLUVIA_S } from "./olorlluvia/OlorLluvia";
import { VenasAzules, DURACION_VENAS_AZULES_S } from "./venas/VenasAzules";
import { LenguaPoste, DURACION_LENGUA_POSTE_S } from "./lenguaposte/LenguaPoste";
import { MentaFria, DURACION_MENTA_FRIA_S } from "./menta/MentaFria";
import { CerebroCongelado, DURACION_CEREBRO_CONGELADO_S } from "./cerebrohelado/CerebroCongelado";
import { HuesoRisa, DURACION_HUESO_RISA_S } from "./huesorisa/HuesoRisa";
import { BotijoFrio, DURACION_BOTIJO_FRIO_S } from "./botijo/BotijoFrio";
import { SalHervir, DURACION_SAL_HERVIR_S } from "./salhervir/SalHervir";
import { AluminioLado, DURACION_ALUMINIO_LADO_S } from "./aluminio/AluminioLado";
import { PapaVerde, DURACION_PAPA_VERDE_S } from "./papaverde/PapaVerde";
import { MentosCoca, DURACION_MENTOS_COCA_S } from "./mentos/MentosCoca";
import { HieloSeco, DURACION_HIELO_SECO_S } from "./hieloseco/HieloSeco";
import { TeCambiaColor, DURACION_TE_CAMBIA_COLOR_S } from "./tecolor/TeCambiaColor";
import { ParmesanoCristales, DURACION_PARMESANO_CRISTALES_S } from "./parmesano/ParmesanoCristales";
import { ArrozRecalentado, DURACION_ARROZ_RECALENTADO_S } from "./arrozrecalentado/ArrozRecalentado";
import { VolcanBasura, DURACION_VOLCAN_BASURA_S } from "./volcanbasura/VolcanBasura";
import { HuracanBomba, DURACION_HURACAN_BOMBA_S } from "./huracanbomba/HuracanBomba";
import { ReactorNadar, DURACION_REACTOR_NADAR_S } from "./reactor/ReactorNadar";
import { CucharadaEstrella, DURACION_CUCHARADA_ESTRELLA_S } from "./cucharada/CucharadaEstrella";
import { AgujeroNegro, DURACION_AGUJERO_NEGRO_S } from "./agujeronegro/AgujeroNegro";
import { LunaDesaparece, DURACION_LUNA_DESAPARECE_S } from "./lunadesaparece/LunaDesaparece";
import { CucarachaBomba, DURACION_CUCARACHA_BOMBA_S } from "./cucaracha/CucarachaBomba";
import { AvestruzCabeza, DURACION_AVESTRUZ_CABEZA_S } from "./avestruz/AvestruzCabeza";
import { MurcielagosCiegos, DURACION_MURCIELAGOS_CIEGOS_S } from "./murcielagos/MurcielagosCiegos";
import { PezMemoria, DURACION_PEZ_MEMORIA_S } from "./pezmemoria/PezMemoria";
import { AfeitarPelo, DURACION_AFEITAR_PELO_S } from "./afeitar/AfeitarPelo";
import { AranasDormir, DURACION_ARANAS_DORMIR_S } from "./aranas/AranasDormir";
import { ApioCalorias, DURACION_APIO_CALORIAS_S } from "./apio/ApioCalorias";
import { CocaVidrio, DURACION_COCA_VIDRIO_S } from "./cocavidrio/CocaVidrio";
import { TomateSinSabor, DURACION_TOMATE_SIN_SABOR_S } from "./tomatesabor/TomateSinSabor";
import { HuevosMarrones, DURACION_HUEVOS_MARRONES_S } from "./huevosmarrones/HuevosMarrones";
import { LataConcava, DURACION_LATA_CONCAVA_S } from "./latacava/LataConcava";
import { VentanasAvion, DURACION_VENTANAS_AVION_S } from "./ventanasavion/VentanasAvion";
import { SemaforoSensor, DURACION_SEMAFORO_S } from "./semaforoespira/SemaforoSensor";
import { Cremallera, DURACION_CREMALLERA_S } from "./cremallera/Cremallera";
import { CarameloChispas, DURACION_CARAMELO_S } from "./caramelo/CarameloChispas";
import { PinaGelatina, DURACION_PINA_GELATINA_S } from "./pinagelatina/PinaGelatina";
import { GuinnessBurbujas, DURACION_GUINNESS_S } from "./guinness/GuinnessBurbujas";
import { GloboFuego, DURACION_GLOBO_FUEGO_S } from "./globofuego/GloboFuego";
import { MayonesaCorta, DURACION_MAYONESA_S } from "./mayonesa/MayonesaCorta";
import { CerealJunta, DURACION_CEREAL_S } from "./cereal/CerealJunta";
import { ManchaCafe, DURACION_MANCHA_CAFE_S } from "./manchacafe/ManchaCafe";
import { TodosSaltan, DURACION_TODOS_SALTAN_S } from "./todossaltan/TodosSaltan";
import { GirasolSol, DURACION_GIRASOL_S } from "./girasol/GirasolSol";
import { MurallaEspacio, DURACION_MURALLA_S } from "./muralla/MurallaEspacio";
import { CamelloJoroba, DURACION_CAMELLO_S } from "./camello/CamelloJoroba";
import { MonedaRascacielos, DURACION_MONEDA_ALTA_S } from "./monedaalta/MonedaRascacielos";
import { ChicleTragado, DURACION_CHICLE_S } from "./chicle/ChicleTragado";
import { EspinacaHierro, DURACION_ESPINACA_S } from "./espinaca/EspinacaHierro";
import { Descafeinado, DURACION_DESCAFEINADO_S } from "./descafeinado/Descafeinado";
import { TermostatoFalso, DURACION_TERMOSTATO_FALSO_S } from "./termofalso/TermostatoFalso";
import { MosquitosExtintos, DURACION_MOSQUITOS_S } from "./mosquitos/MosquitosExtintos";
import { SalmonTenido, DURACION_SALMON_S } from "./salmon/SalmonTenido";
import { QuesoCelulosa, DURACION_QUESO_CELULOSA_S } from "./quesorallado/QuesoCelulosa";
import { SurimiCangrejo, DURACION_SURIMI_S } from "./surimi/SurimiCangrejo";
import { VainillaCara, DURACION_VAINILLA_S } from "./vainilla/VainillaCara";
import { ToroRojo, DURACION_TORO_ROJO_S } from "./tororojo/ToroRojo";
import { RayoDosVeces, DURACION_RAYO_DOS_S } from "./rayodos/RayoDosVeces";
import { SolApaga, DURACION_SOL_APAGA_S } from "./solapaga/SolApaga";
import { AscensorCae, DURACION_ASCENSOR_CAE_S } from "./ascensorcae/AscensorCae";
import { TierraSeDetiene, DURACION_TIERRA_DETIENE_S } from "./tierradetiene/TierraSeDetiene";
import { AguaMpemba, DURACION_MPEMBA_S } from "./mpemba/AguaMpemba";
import { TostadaCae, DURACION_TOSTADA_S } from "./tostada/TostadaCae";
import { CocaLightFlota, DURACION_COCA_LIGHT_S } from "./cocalight/CocaLightFlota";
import { MaicenaSolida, DURACION_MAICENA_S } from "./maicena/MaicenaSolida";
import { Glutamato, DURACION_GLUTAMATO_S } from "./glutamato/Glutamato";
import { CerrarApps, DURACION_CERRAR_APPS_S } from "./cerrarapps/CerrarApps";
import { CasinoReloj, DURACION_CASINO_S } from "./casino/CasinoReloj";
import { Precio999, DURACION_PRECIO999_S } from "./precio999/Precio999";
import { PlatanoDulces, DURACION_PLATANO_S } from "./platano/PlatanoDulces";
import { SalRosa, DURACION_SAL_ROSA_S } from "./salrosa/SalRosa";
import { MapsTrafico, DURACION_MAPS_TRAFICO_S } from "./mapstrafico/MapsTrafico";
import { PuertaOlvido, DURACION_PUERTA_OLVIDO_S } from "./puertaolvido/PuertaOlvido";
import { FuegoAzul, DURACION_FUEGO_AZUL_S } from "./fuegoazul/FuegoAzul";
import { VacasCebra, DURACION_VACAS_CEBRA_S } from "./vacascebra/VacasCebra";
import { WombatCubos, DURACION_WOMBAT_S } from "./wombat/WombatCubos";
import { Moneda51, DURACION_MONEDA51_S } from "./moneda51/Moneda51";
import { RanaCristal, DURACION_RANA_CRISTAL_S } from "./ranacristal/RanaCristal";
import { EstacionesColombia, DURACION_ESTACIONES_S } from "./estaciones/EstacionesColombia";
import { PiedrasNavegantes, DURACION_PIEDRAS_S } from "./piedras/PiedrasNavegantes";
import { TomateAvion, DURACION_TOMATE_AVION_S } from "./tomateavion/TomateAvion";
import { CicloNasal, DURACION_CICLO_NASAL_S } from "./ciclonasal/CicloNasal";
import { TortillaCal, DURACION_TORTILLA_CAL_S } from "./tortilla/TortillaCal";
import { HojasTe, DURACION_HOJAS_TE_S } from "./hojaste/HojasTe";
import { HuevoGira, DURACION_HUEVO_GIRA_S } from "./huevogira/HuevoGira";
import { BasuraSol, DURACION_BASURA_SOL_S } from "./basurasol/BasuraSol";
import { BalaAire, DURACION_BALA_AIRE_S } from "./balaaire/BalaAire";
import { CoriolisEcuador, DURACION_CORIOLIS_S } from "./coriolis/CoriolisEcuador";
import { InodoroAerosol, DURACION_INODORO_AEROSOL_S } from "./inodoroaerosol/InodoroAerosol";
import { WasabiFalso, DURACION_WASABI_S } from "./wasabi/WasabiFalso";
import { CocaMc, DURACION_COCAMC_S } from "./cocamc/CocaMc";
import { AlertaSismica, DURACION_ALERTASISMICA_S } from "./alertasismica/AlertaSismica";
import { Arrocera, DURACION_ARROCERA_S } from "./arrocera/Arrocera";
import { PuntoCiego, DURACION_PUNTOCIEGO_S } from "./puntociego/PuntoCiego";
import { KetchupSale, DURACION_KETCHUP_S } from "./ketchup/KetchupSale";
import { Papel42, DURACION_PAPEL42_S } from "./papel42/Papel42";
import { SinTraje, DURACION_SINTRAJE_S } from "./sintraje/SinTraje";
import { ZanahoriaVista, DURACION_ZANAHORIA_S } from "./zanahoria/ZanahoriaVista";
import { ModoAvion, DURACION_MODOAVION_S } from "./modoavion/ModoAvion";
import { HuevosNevera, DURACION_HUEVOSNEVERA_S } from "./huevosnevera/HuevosNevera";
import { BotonAscensor, DURACION_BOTONASCENSOR_S } from "./botonascensor/BotonAscensor";
import { AguaBlanca, DURACION_AGUABLANCA_S } from "./aguablanca/AguaBlanca";
import { VelaEspacio, DURACION_VELAESPACIO_S } from "./velaespacio/VelaEspacio";
import { OllaSeguros, DURACION_OLLASEGUROS_S } from "./ollapresion/OllaSeguros";
import { BurbujasRedondas, DURACION_BURBUJAS_S } from "./burbujas/BurbujasRedondas";
import { ColumnasBasalto, DURACION_BASALTO_S } from "./basalto/ColumnasBasalto";
import { HojasOtono, DURACION_OTONO_S } from "./otono/HojasOtono";
import { DesiertoNoche, DURACION_DESIERTO_S } from "./desierto/DesiertoNoche";
import { MonedasCopa, DURACION_MONEDASCOPA_S } from "./monedascopa/MonedasCopa";
import { ReflejoInmersion, DURACION_INMERSION_S } from "./inmersion/ReflejoInmersion";
import { HieloFlota, DURACION_HIELOFLOTA_S } from "./hieloflota/HieloFlota";
import { LactosaAdultos, DURACION_LACTOSA_S } from "./lactosa/LactosaAdultos";
import { PalomitasGranos, DURACION_PALOMITAS_S } from "./palomitas/PalomitasGranos";
import { TermostatoCera, DURACION_TERMOSTATO_S } from "./termostato/TermostatoCera";
import { AstronautaCrece, DURACION_ASTRONAUTA_S } from "./astronauta/AstronautaCrece";
import { PuenteCongela, DURACION_PUENTEHIELO_S } from "./puentehielo/PuenteCongela";
import { RuborHumano, DURACION_RUBOR_S } from "./rubor/RuborHumano";
import { FrutaMadura, DURACION_ETILENO_S } from "./etileno/FrutaMadura";
import { OlorRecuerdo, DURACION_OLORREC_S } from "./olorrecuerdo/OlorRecuerdo";
import { VidrioLiquido, DURACION_VIDRIOLIQ_S } from "./vidrioliquido/VidrioLiquido";
import { HieloTransparente, DURACION_HIELOTRANSP_S } from "./hielotransparente/HieloTransparente";
import { Titilan, DURACION_TITILAN_S } from "./titilan/Titilan";
import { HuevoCocido, DURACION_HUEVO_S } from "./huevococido/HuevoCocido";
import { RelojAutomatico, DURACION_RELOJAUTO_S } from "./relojauto/RelojAutomatico";
import { HuellasGemelos, DURACION_HUELLAS_S } from "./huellas/HuellasGemelos";
import { TurboAuto, DURACION_TURBO_S } from "./turbo/TurboAuto";
import { CorazonCansa, DURACION_CORAZON_S } from "./corazon/CorazonCansa";
import { NubePesa, DURACION_NUBEPESA_S } from "./nubepesa/NubePesa";
import { ShazamCancion, DURACION_SHAZAM_S } from "./shazam/ShazamCancion";
import { FrenosAire, DURACION_FRENOSAIRE_S } from "./frenosaire/FrenosAire";
import { CafeBano, DURACION_CAFEBANO_S } from "./cafebano/CafeBano";
import { MaquinaCoser, DURACION_MAQUINACOSER_S } from "./maquinacoser/MaquinaCoser";
import { HuesosBebe, DURACION_HUESOSBEBE_S } from "./huesosbebe/HuesosBebe";
import { CuchilloCeramica, DURACION_CERAMICA_S } from "./ceramica/CuchilloCeramica";
import { TresAspas, DURACION_ASPAS_S } from "./aspas/TresAspas";
import { PapelAceite, DURACION_PAPELACEITE_S } from "./papelaceite/PapelAceite";
import { MandarinaGajos, DURACION_MANDARINA_S } from "./mandarina/MandarinaGajos";
import { CongeladorLleno, DURACION_CONGELADOR_S } from "./congelador/CongeladorLleno";
import { BotoxVeneno, DURACION_BOTOX_S } from "./botox/BotoxVeneno";
import { TiburonGroenlandia, DURACION_TIBURON_S } from "./tiburon/TiburonGroenlandia";
import { FormulaHumano, DURACION_FORMULA_S } from "./formulahumano/FormulaHumano";
import { AguaTibia, DURACION_ADAPTACION_S } from "./adaptacion/AguaTibia";
import { CintaMetrica, DURACION_CINTA_S } from "./cintametrica/CintaMetrica";
import { Fluxometro, DURACION_FLUXOMETRO_S } from "./fluxometro/Fluxometro";
import { ReflejoRodilla, DURACION_RODILLA_S } from "./rodilla/ReflejoRodilla";
import { AguaAzul, DURACION_AGUAAZUL_S } from "./aguaazul/AguaAzul";
import { ClasificadoraPapas, DURACION_CLASIFICADORA_S } from "./clasificadora/ClasificadoraPapas";
import { PieSeis, DURACION_PIESEIS_S } from "./pieseis/PieSeis";
import { BolsaCuello, DURACION_BOLSA_S } from "./bolsaplastico/BolsaCuello";
import { TenedorMicroondas, DURACION_TENEDOR_S } from "./tenedor/TenedorMicroondas";
import { DiscoDuro, DURACION_DISCODURO_S } from "./discoduro/DiscoDuro";
import { CoffeeDelight, DURACION_COFFEE_S } from "./coffeedelight/CoffeeDelight";
import { TigoVelocidad, DURACION_TIGO_S } from "./tigo/TigoVelocidad";
import { Bumeran, DURACION_BUMERAN_S } from "./bumeran/Bumeran";
import { TipoSangre, DURACION_SANGRE_S } from "./sangretipo/TipoSangre";
import { CalentadorManos, DURACION_CALENTADOR_S } from "./calentador/CalentadorManos";
import { PuenteColgante, DURACION_PUENTE_S } from "./puente/PuenteColgante";
import { SaciedadSemantica, DURACION_SACIEDAD_S } from "./saciedad/SaciedadSemantica";
import { RadarPolicia, DURACION_RADAR_S } from "./radarpoli/RadarPolicia";
import { PanDuro, DURACION_PANDURO_S } from "./panduro/PanDuro";
import { CamaraClic, DURACION_OBTURADOR_S } from "./obturador/CamaraClic";
import { GatoCae, DURACION_GATO_S } from "./gatocae/GatoCae";
import { BotellaSoplado, DURACION_PREFORMA_S } from "./preforma/BotellaSoplado";
import { MiembroFantasma, DURACION_FANTASMA_S } from "./fantasma/MiembroFantasma";
import { CamaClavos, DURACION_CLAVOS_S } from "./clavos/CamaClavos";
import { ControlRemoto, DURACION_CONTROL_S } from "./controlremoto/ControlRemoto";
import { PiedraRebota, DURACION_PIEDRA_S } from "./piedrarebota/PiedraRebota";
import { LlaveCerradura, DURACION_CERRADURA_S } from "./cerradura/LlaveCerradura";
import { LlaveStilson, DURACION_STILSON_S } from "./stilson/LlaveStilson";
import { Amortiguador, DURACION_AMORTIGUADOR_S } from "./amortiguador/Amortiguador";
import { VisorNocturno, DURACION_VISOR_S } from "./visor/VisorNocturno";
import { BotellaPicada, DURACION_PICADA_S } from "./picada/BotellaPicada";
import { DolorEspejo, DURACION_ESPEJODOLOR_S } from "./espejodolor/DolorEspejo";
import { ChorroGotas, DURACION_CHORRO_S } from "./chorro/ChorroGotas";
import { EfectoCoctel, DURACION_COCTEL_S } from "./coctel/EfectoCoctel";
import { EstufaTermopar, DURACION_TERMOPAR_S } from "./termopar/EstufaTermopar";
import { CafeDerrama, DURACION_CAFEOLA_S } from "./cafeola/CafeDerrama";
import { SierraYeso, DURACION_YESO_S } from "./yeso/SierraYeso";
import { PanalAbsorbe, DURACION_PANAL_S } from "./panal/PanalAbsorbe";
import { MareoAuto, DURACION_MAREO_S } from "./mareo/MareoAuto";
import { LectorQr, DURACION_LECTORQR_S } from "./lectorqr/LectorQr";
import { AguacateCafe, DURACION_AGUACATE_S } from "./aguacate/AguacateCafe";
import { EstornudoOjos, DURACION_ESTORNUDO_S } from "./estornudo/EstornudoOjos";
import { Winglets, DURACION_WINGLETS_S } from "./winglets/Winglets";
import { Ampollas, DURACION_AMPOLLA_S } from "./ampolla/Ampollas";
import { SalOsmosis, DURACION_OSMOSIS_S } from "./osmosis/SalOsmosis";
import { BuscaPolos, DURACION_BUSCAPOLOS_S } from "./buscapolos/BuscaPolos";
import { ViajeVuelta, DURACION_VUELTA_S } from "./vuelta/ViajeVuelta";
import { MotorDiesel, DURACION_DIESEL_S } from "./diesel/MotorDiesel";
import { FrenosAbs, DURACION_ABS_S } from "./abs/FrenosAbs";
import { BolsaPapas, DURACION_PAPAS_S } from "./papas/BolsaPapas";
import { QuesoDerretido, DURACION_QUESO_S } from "./queso/QuesoDerretido";
import { CargaInalambrica, DURACION_QI_S } from "./qi/CargaInalambrica";
import { JuegosFeria, DURACION_FERIA_S } from "./feria/JuegosFeria";
import { EstrellaFugaz, DURACION_ESTRELLAFUGAZ_S } from "./estrellafugaz/EstrellaFugaz";
import { RopaMojada, DURACION_ROPAMOJADA_S } from "./ropamojada/RopaMojada";
import { AceiteOlas, DURACION_ACEITE_S } from "./aceite/AceiteOlas";
import { Fosfenos, DURACION_FOSFENOS_S } from "./fosfenos/Fosfenos";
import { EspaguetiTres, DURACION_ESPAGUETI_S } from "./espagueti/EspaguetiTres";
import { ReversoresEmpuje, DURACION_REVERSORES_S } from "./reversores/ReversoresEmpuje";
import { FlamencoRosa, DURACION_FLAMENCO_S } from "./flamenco/FlamencoRosa";
import { EfectoLarsen, DURACION_LARSEN_S } from "./larsen/EfectoLarsen";
import { NivelBurbuja, DURACION_NIVEL_S } from "./nivel/NivelBurbuja";
import { SudorNervios, DURACION_SUDORNERVIOS_S } from "./sudornervios/SudorNervios";
import { DardoNerf, DURACION_NERF_S } from "./nerf/DardoNerf";
import { DetectorCO, DURACION_DETECTORCO_S } from "./detectorco/DetectorCO";
import { Rotomartillo, DURACION_ROTOMARTILLO_S } from "./rotomartillo/Rotomartillo";
import { CabezaExplosiva, DURACION_CABEZAEXPLOSIVA_S } from "./cabezaexplosiva/CabezaExplosiva";
import { EsferasAsteroides, DURACION_ESFERAS_S } from "./esferas/EsferasAsteroides";
import { Cierrapuertas, DURACION_CIERRAPUERTAS_S } from "./cierrapuertas/Cierrapuertas";
import { CortePapel, DURACION_PAPEL_S } from "./papel/CortePapel";
import { TrenMaglev, DURACION_MAGLEV_S } from "./maglev/TrenMaglev";
import { LecheUht, DURACION_LECHEUHT_S } from "./lecheuht/LecheUht";
import { Cronostasis, DURACION_CRONOSTASIS_S } from "./cronostasis/Cronostasis";
import { HeliceReves, DURACION_ESTROBOSCOPIO_S } from "./estroboscopio/HeliceReves";
import { MotorPasos, DURACION_STEPPER_S } from "./stepper/MotorPasos";
import { LlorarNariz, DURACION_LAGRIMAS_S } from "./lagrimas/LlorarNariz";
import { CucharaOlla, DURACION_CUCHARA_S } from "./cuchara/CucharaOlla";
import { CamaleonOjos, DURACION_CAMALEON_S } from "./camaleon/CamaleonOjos";
import { ImanMartillo, DURACION_MARTILLO_S } from "./martillo/ImanMartillo";
import { Taximetro, DURACION_TAXIMETRO_S } from "./taximetro/Taximetro";
import { JugoNaranja, DURACION_NARANJA_S } from "./naranja/JugoNaranja";
import { HologramaBillete, DURACION_HOLOGRAMA_S } from "./holograma/HologramaBillete";
import { AlcantarillaRedonda, DURACION_ALCANTARILLA_S } from "./alcantarilla/AlcantarillaRedonda";
import { GolpeBarbilla, DURACION_BARBILLA_S } from "./barbilla/GolpeBarbilla";
import { CarbonSinLlama, DURACION_BRASAS_S } from "./brasas/CarbonSinLlama";
import { PeajeRfid, DURACION_RFID_S } from "./rfid/PeajeRfid";
import { AguaOido, DURACION_GOTA_S } from "./gota/AguaOido";
import { SierraSawstop, DURACION_SAWSTOP_S } from "./sawstop/SierraSawstop";
import { ChocolateCristales, DURACION_CHOCOLATE_S } from "./chocolate/ChocolateCristales";
import { FrenosCarbono, DURACION_FRENOS_S } from "./frenos/FrenosCarbono";
import { LunaAlejandose, DURACION_LUNALEJA_S } from "./lunaleja/LunaAlejandose";
import { PantallaOreja, DURACION_PROXIMIDAD_S } from "./proximidad/PantallaOreja";
import { Sifon, DURACION_SIFON_S } from "./sifon/Sifon";
import { CloroManchas, DURACION_CLORO_S } from "./cloro/CloroManchas";
import { PuertaSensor, DURACION_PUERTA_S } from "./puerta/PuertaSensor";
import { BuhoSilencio, DURACION_BUHO_S } from "./buho/BuhoSilencio";
import { EspejismoCarretera, DURACION_ESPEJISMO_S } from "./espejismo/EspejismoCarretera";
import { TorresAltaTension, DURACION_TORRES_S } from "./torres/TorresAltaTension";
import { PanzaRuge, DURACION_TRIPAS_S } from "./tripas/PanzaRuge";
import { ZoomPeriscopio, DURACION_PERISCOPIO_S } from "./periscopio/ZoomPeriscopio";
import { PlumaFuente, DURACION_ESTILOGRAFICA_S } from "./estilografica/PlumaFuente";
import { VisionNocturna, DURACION_OSCURO_S } from "./oscuro/VisionNocturna";
import { EncendedorPlasma, DURACION_PLASMA_S } from "./plasma/EncendedorPlasma";
import { LataAgitada, DURACION_REFRESCO_S } from "./refresco/LataAgitada";
import { SirenaDoppler, DURACION_DOPPLER_S } from "./doppler/SirenaDoppler";
import { Oximetro, DURACION_OXIMETRO_S } from "./oximetro/Oximetro";
import { Dialisis, DURACION_DIALISIS_S } from "./dialisis/Dialisis";
import { Cortaunas, DURACION_CORTAUNAS_S } from "./cortaunas/Cortaunas";
import { PistolaSilicona, DURACION_SILICONA_S } from "./silicona/PistolaSilicona";
import { TermometroInfrarrojo, DURACION_INFRARROJO_S } from "./infrarrojo/TermometroInfrarrojo";
import { CelularVibra, DURACION_VIBRA_S } from "./vibra/CelularVibra";
import { Limpiaparabrisas, DURACION_PARABRISAS_S } from "./parabrisas/Limpiaparabrisas";
import { Torquimetro, DURACION_TORQUE_S } from "./torque/Torquimetro";
import { MetalMemoria, DURACION_NITINOL_S } from "./nitinol/MetalMemoria";
import { LataAire, DURACION_AIRE_S } from "./aire/LataAire";
import { BateriaLenta, DURACION_BATERIA_S } from "./bateria/BateriaLenta";
import { MemoriaUsb, DURACION_FLASH_S } from "./flash/MemoriaUsb";
import { CaminarCirculos, DURACION_CIRCULOS_S } from "./circulos/CaminarCirculos";
import { PlantaTrepadora, DURACION_TREPADORA_S } from "./trepadora/PlantaTrepadora";
import { GuitarraAcustica, DURACION_GUITARRA_S } from "./guitarra/GuitarraAcustica";
import { FrotarGolpe, DURACION_COMPUERTA_S } from "./compuerta/FrotarGolpe";
import { HelicopteroVuela, DURACION_HELICOPTERO_S } from "./helicoptero/HelicopteroVuela";
import { BarcoFlota, DURACION_BARCO_S } from "./barco/BarcoFlota";
import { ConvertidorCatalitico, DURACION_CATALIZADOR_S } from "./catalizador/ConvertidorCatalitico";
import { RetrovisorAuto, DURACION_RETROVISOR_S } from "./retrovisor/RetrovisorAuto";
import { LentesTransitions, DURACION_FOTOCROM_S } from "./fotocrom/LentesTransitions";
import { LentesAgujeritos, DURACION_AGUJEROS_S } from "./agujeros/LentesAgujeritos";
import { TarjetaSim, DURACION_SIM_S } from "./sim/TarjetaSim";
import { AnillosTinta, DURACION_VORTICE_S } from "./vortice/AnillosTinta";
import { PruebaEmbarazo, DURACION_EMBARAZO_S } from "./embarazo/PruebaEmbarazo";
import { CaraLuna, DURACION_LUNA_S } from "./luna/CaraLuna";
import { ChipTarjeta, DURACION_CHIP_S } from "./chip/ChipTarjeta";
import { MoscaReflejos, DURACION_MOSCA_S } from "./mosca/MoscaReflejos";
import { EscaleraElectrica, DURACION_ESCALERA_S } from "./escalera/EscaleraElectrica";
import { HumoRefresco, DURACION_HUMITO_S } from "./humito/HumoRefresco";
import { HuellaCelular, DURACION_HUELLA_S } from "./huellacel/HuellaCelular";
import { FibraCarbono, DURACION_FIBRA_S } from "./fibra/FibraCarbono";
import { HieloResbala, DURACION_HIELO_S } from "./hielo/HieloResbala";
import { TanqueInodoro, DURACION_INODORO_S } from "./inodoro/TanqueInodoro";
import { EspejoEmpanado, DURACION_EMPANO_S } from "./empano/EspejoEmpanado";
import { PlataformaHuracan, DURACION_PLATAFORMA_S } from "./plataforma/PlataformaHuracan";
import { FacturaGratis, DURACION_FACTURA_S } from "./factura/FacturaGratis";
import { LamparaLava, DURACION_LAVA_S } from "./lava/LamparaLava";
import { LentesPolarizados, DURACION_POLAR_S } from "./polar/LentesPolarizados";
import { MosquitoElige, DURACION_MOSQUITO_S } from "./mosquito/MosquitoElige";
import { VenenoSangre, DURACION_VENENO_S } from "./veneno/VenenoSangre";
import { PerlaOstra, DURACION_PERLA_S } from "./perla/PerlaOstra";
import { RelojAtomico, DURACION_ATOMICO_S } from "./atomico/RelojAtomico";
import { AnestesiaDentista, DURACION_ANESTESIA_S } from "./anestesia/AnestesiaDentista";
import { CilantroJabon, DURACION_CILANTRO_S } from "./cilantro/CilantroJabon";
import { ApendiceBunker, DURACION_APENDICE_S } from "./apendice/ApendiceBunker";
import { ChileAgua, DURACION_CHILE_S } from "./chile/ChileAgua";
import { CafeSueno, DURACION_CAFE_S } from "./cafe/CafeSueno";
import { TicketTermico, DURACION_TICKET_S } from "./ticket/TicketTermico";
import { CajeroBilletes, DURACION_CAJERO_S } from "./cajero/CajeroBilletes";
import { PerroRastreador, DURACION_PERRO_S } from "./perro/PerroRastreador";
import { CarbonActivado, DURACION_CARBON_S } from "./carbon/CarbonActivado";
import { EdadFosil, DURACION_FOSIL_S } from "./fosil/EdadFosil";
import { BalaFirma, DURACION_BALISTICA_S } from "./balistica/BalaFirma";
import { DURACION_LUMINOL_S, LuminolSangre } from "./luminol/LuminolSangre";
import { ComoImprime, DURACION_IMPRESORA_S } from "./impresora/ComoImprime";
import { ComidaTibia, DURACION_NEVERA_S } from "./nevera/ComidaTibia";
import {
  DURACION_LLUVIACEREBRO_S,
  LluviaCerebro,
} from "./lluviacerebro/LluviaCerebro";
import {
  DURACION_ASTRO_S,
  MusculosEspacio,
} from "./astronautas/MusculosEspacio";
import { DURACION_RADIOLOFI_S, RadioLofi } from "./radiolofi/RadioLofi";
import { ComposicionesLoFi } from "./lofi/LoFi";
import { ComposicionesRec } from "./recopilacion/Recopilacion";
import { AuroraMexico, DURACION_AURORA_S } from "./aurora/AuroraMexico";
import { Catatumbo, DURACION_CATATUMBO_S } from "./catatumbo/Catatumbo";
import { LluviaLoFi, LOOP_FRAMES } from "./lluvia/LluviaLoFi";
import { DURACION_JETFLORIDA_S, JetFlorida } from "./jetflorida/JetFlorida";
import {
  Antitranspirante,
  DURACION_ANTI_S,
} from "./antitranspirante/Antitranspirante";
import { PlumaBorrable, DURACION_PLUMA_S } from "./pluma/PlumaBorrable";
import {
  EncendedorPiezo,
  DURACION_ENCENDEDOR_S,
} from "./encendedor/EncendedorPiezo";
import { PresionLlanta, DURACION_LLANTA_S } from "./llanta/PresionLlanta";
import { TronarDedos, DURACION_DEDOS_S } from "./dedos/TronarDedos";
import { PilasRebote, DURACION_PILAS_S } from "./pilas/PilasRebote";
import {
  CandadoCombinacion,
  DURACION_CANDADO_S,
} from "./candado/CandadoCombinacion";
import { DURACION_LENTES3D_S, Lentes3D } from "./lentes3d/Lentes3D";
import { DURACION_PLUMON_S, PlumonBillete } from "./plumon/PlumonBillete";
import { DURACION_RAYOSX_S, RayosMaleta } from "./rayosx/RayosMaleta";
import { DetectorHumo, DURACION_HUMO_S } from "./humo/DetectorHumo";
import { DURACION_INMUNE_S, MemoriaInmune } from "./inmune/MemoriaInmune";
import { DURACION_MONEDA_S, MonedaFalsa } from "./moneda/MonedaFalsa";
import { DURACION_OIDOS_S, OidosTapados } from "./oidos/OidosTapados";
import { DURACION_ORO_S, OroInvisible } from "./oro/OroInvisible";
import { DURACION_INSERTO_S, InsertoVioleta } from "./luminous/InsertoVioleta";
import { MicroondasVideo } from "./microondas/MicroondasVideo";
import { DURACION_OJOS_S, OjosRojos } from "./ojos/OjosRojos";
import { OllaPresion } from "./olla/OllaPresion";
import { DURACION_PAJARO_S, PajaroCable } from "./pajaro/PajaroCable";
import { DURACION_PEDOS_S, PedosCiencia } from "./pedos/PedosCiencia";
import { DURACION_PIE_S, PieMito } from "./pie/PieMito";
import { DURACION_PINA_S, PinaMito } from "./pina/PinaMito";
import { DURACION_REGLA_S, ReglaSincronia } from "./regla/ReglaSincronia";
import { DURACION_RELOJ_S, RelojCuarzo } from "./reloj/RelojCuarzo";
import { DURACION_RIMEL_S, RimelBombeo } from "./rimel/RimelBombeo";
import { CabezaPerfilPreview } from "./components/CabezaPerfil";
import { DURACION_TUNEL_S, TunelTierra } from "./tunel/TunelTierra";
import { DURACION_VOZ_S, VozGrabada } from "./voz/VozGrabada";
import { DURACION_TINNITUS_S, Tinnitus } from "./tinnitus/Tinnitus";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LeyDeOhm"
        component={LeyDeOhm}
        durationInFrames={2040}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BateriaDescargada"
        component={BateriaDescargada}
        durationInFrames={2040}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OllaPresion"
        component={OllaPresion}
        durationInFrames={1875}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Microondas"
        component={MicroondasVideo}
        durationInFrames={2022}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PajaroCable"
        component={PajaroCable}
        durationInFrames={Math.round(DURACION_PAJARO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LuzInstante"
        component={LuzInstante}
        durationInFrames={Math.round(DURACION_INSTANTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Tinnitus"
        component={Tinnitus}
        durationInFrames={Math.round(DURACION_TINNITUS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AntenaNasa"
        component={AntenaNasa}
        durationInFrames={Math.round(DURACION_ANTENA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AguaCobro"
        component={AguaCobro}
        durationInFrames={Math.round(DURACION_AGUA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RelojCuarzo"
        component={RelojCuarzo}
        durationInFrames={Math.round(DURACION_RELOJ_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PinaMito"
        component={PinaMito}
        durationInFrames={Math.round(DURACION_PINA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PortatilTienda"
        component={PortatilTienda}
        durationInFrames={Math.round(DURACION_APPLE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReglaCinco"
        component={ReglaCinco}
        durationInFrames={Math.round(DURACION_CINCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RimelBombeo"
        component={RimelBombeo}
        durationInFrames={Math.round(DURACION_RIMEL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="IbuprofenoGenerico"
        component={IbuprofenoGenerico}
        durationInFrames={Math.round(DURACION_IBU_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EspejoMito"
        component={EspejoMito}
        durationInFrames={Math.round(DURACION_ESPEJO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OjosRojos"
        component={OjosRojos}
        durationInFrames={Math.round(DURACION_OJOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TunelTierra"
        component={TunelTierra}
        durationInFrames={Math.round(DURACION_TUNEL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReglaSincronia"
        component={ReglaSincronia}
        durationInFrames={Math.round(DURACION_REGLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PedosCiencia"
        component={PedosCiencia}
        durationInFrames={Math.round(DURACION_PEDOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VozGrabada"
        component={VozGrabada}
        durationInFrames={Math.round(DURACION_VOZ_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PieMito"
        component={PieMito}
        durationInFrames={Math.round(DURACION_PIE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GasolinaCorte"
        component={GasolinaCorte}
        durationInFrames={Math.round(DURACION_GAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuesosRenuevan"
        component={HuesosRenuevan}
        durationInFrames={Math.round(DURACION_HUESOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MapaLengua"
        component={MapaLengua}
        durationInFrames={Math.round(DURACION_LENGUA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HigadoRegenera"
        component={HigadoRegenera}
        durationInFrames={Math.round(DURACION_HIGADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CobreVerde"
        component={CobreVerde}
        durationInFrames={Math.round(DURACION_COBRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BunuelosGiran"
        component={BunuelosGiran}
        durationInFrames={Math.round(DURACION_BUNUELOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TiraBimetalica"
        component={TiraBimetalica}
        durationInFrames={Math.round(DURACION_BIMETAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TarjetaContactless"
        component={TarjetaContactless}
        durationInFrames={Math.round(DURACION_CONTACTLESS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AmnesiaInfantil"
        component={AmnesiaInfantil}
        durationInFrames={Math.round(DURACION_AMNESIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EspejoEspia"
        component={EspejoEspia}
        durationInFrames={Math.round(DURACION_ESPIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MimosaPudica"
        component={MimosaPudica}
        durationInFrames={Math.round(DURACION_MIMOSA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CarpinteroG"
        component={CarpinteroG}
        durationInFrames={Math.round(DURACION_CARPINTERO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LataAutocalentable"
        component={LataAutocalentable}
        durationInFrames={Math.round(DURACION_LATA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GripeSabor"
        component={GripeSabor}
        durationInFrames={Math.round(DURACION_GRIPE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PetaZetas"
        component={PetaZetas}
        durationInFrames={Math.round(DURACION_PETA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CinturonBloqueo"
        component={CinturonBloqueo}
        durationInFrames={Math.round(DURACION_CINTURON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArenasMovedizas"
        component={ArenasMovedizas}
        durationInFrames={Math.round(DURACION_ARENAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Alcoholimetro"
        component={Alcoholimetro}
        durationInFrames={Math.round(DURACION_ALCOHOL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Silenciador"
        component={Silenciador}
        durationInFrames={Math.round(DURACION_SILEN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AsientoEyectable"
        component={AsientoEyectable}
        durationInFrames={Math.round(DURACION_EYECT_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OroInvisible"
        component={OroInvisible}
        durationInFrames={Math.round(DURACION_ORO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MemoriaInmune"
        component={MemoriaInmune}
        durationInFrames={Math.round(DURACION_INMUNE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OidosTapados"
        component={OidosTapados}
        durationInFrames={Math.round(DURACION_OIDOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DetectorHumo"
        component={DetectorHumo}
        durationInFrames={Math.round(DURACION_HUMO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MonedaFalsa"
        component={MonedaFalsa}
        durationInFrames={Math.round(DURACION_MONEDA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CandadoCombinacion"
        component={CandadoCombinacion}
        durationInFrames={Math.round(DURACION_CANDADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlumonBillete"
        component={PlumonBillete}
        durationInFrames={Math.round(DURACION_PLUMON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RayosMaleta"
        component={RayosMaleta}
        durationInFrames={Math.round(DURACION_RAYOSX_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Lentes3D"
        component={Lentes3D}
        durationInFrames={Math.round(DURACION_LENTES3D_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Antitranspirante"
        component={Antitranspirante}
        durationInFrames={Math.round(DURACION_ANTI_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlumaBorrable"
        component={PlumaBorrable}
        durationInFrames={Math.round(DURACION_PLUMA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EncendedorPiezo"
        component={EncendedorPiezo}
        durationInFrames={Math.round(DURACION_ENCENDEDOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PresionLlanta"
        component={PresionLlanta}
        durationInFrames={Math.round(DURACION_LLANTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TronarDedos"
        component={TronarDedos}
        durationInFrames={Math.round(DURACION_DEDOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PilasRebote"
        component={PilasRebote}
        durationInFrames={Math.round(DURACION_PILAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JetFlorida"
        component={JetFlorida}
        durationInFrames={Math.round(DURACION_JETFLORIDA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LluviaLoFi"
        component={LluviaLoFi}
        durationInFrames={LOOP_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <ComposicionesLoFi />
      <Composition
        id="RadioLofi"
        component={RadioLofi}
        durationInFrames={Math.round(DURACION_RADIOLOFI_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MusculosEspacio"
        component={MusculosEspacio}
        durationInFrames={Math.round(DURACION_ASTRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LluviaCerebro"
        component={LluviaCerebro}
        durationInFrames={Math.round(DURACION_LLUVIACEREBRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ComidaTibia"
        component={ComidaTibia}
        durationInFrames={Math.round(DURACION_NEVERA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ComoImprime"
        component={ComoImprime}
        durationInFrames={Math.round(DURACION_IMPRESORA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LuminolSangre"
        component={LuminolSangre}
        durationInFrames={Math.round(DURACION_LUMINOL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BalaFirma"
        component={BalaFirma}
        durationInFrames={Math.round(DURACION_BALISTICA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EdadFosil"
        component={EdadFosil}
        durationInFrames={Math.round(DURACION_FOSIL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CarbonActivado"
        component={CarbonActivado}
        durationInFrames={Math.round(DURACION_CARBON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerroRastreador"
        component={PerroRastreador}
        durationInFrames={Math.round(DURACION_PERRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CajeroBilletes"
        component={CajeroBilletes}
        durationInFrames={Math.round(DURACION_CAJERO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TicketTermico"
        component={TicketTermico}
        durationInFrames={Math.round(DURACION_TICKET_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CafeSueno"
        component={CafeSueno}
        durationInFrames={Math.round(DURACION_CAFE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChileAgua"
        component={ChileAgua}
        durationInFrames={Math.round(DURACION_CHILE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ApendiceBunker"
        component={ApendiceBunker}
        durationInFrames={Math.round(DURACION_APENDICE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CilantroJabon"
        component={CilantroJabon}
        durationInFrames={Math.round(DURACION_CILANTRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AnestesiaDentista"
        component={AnestesiaDentista}
        durationInFrames={Math.round(DURACION_ANESTESIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RelojAtomico"
        component={RelojAtomico}
        durationInFrames={Math.round(DURACION_ATOMICO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerlaOstra"
        component={PerlaOstra}
        durationInFrames={Math.round(DURACION_PERLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VenenoSangre"
        component={VenenoSangre}
        durationInFrames={Math.round(DURACION_VENENO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MosquitoElige"
        component={MosquitoElige}
        durationInFrames={Math.round(DURACION_MOSQUITO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LentesPolarizados"
        component={LentesPolarizados}
        durationInFrames={Math.round(DURACION_POLAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LamparaLava"
        component={LamparaLava}
        durationInFrames={Math.round(DURACION_LAVA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FacturaGratis"
        component={FacturaGratis}
        durationInFrames={Math.round(DURACION_FACTURA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlataformaHuracan"
        component={PlataformaHuracan}
        durationInFrames={Math.round(DURACION_PLATAFORMA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EspejoEmpanado"
        component={EspejoEmpanado}
        durationInFrames={Math.round(DURACION_EMPANO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TanqueInodoro"
        component={TanqueInodoro}
        durationInFrames={Math.round(DURACION_INODORO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HieloResbala"
        component={HieloResbala}
        durationInFrames={Math.round(DURACION_HIELO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FibraCarbono"
        component={FibraCarbono}
        durationInFrames={Math.round(DURACION_FIBRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuellaCelular"
        component={HuellaCelular}
        durationInFrames={Math.round(DURACION_HUELLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HumoRefresco"
        component={HumoRefresco}
        durationInFrames={Math.round(DURACION_HUMITO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EscaleraElectrica"
        component={EscaleraElectrica}
        durationInFrames={Math.round(DURACION_ESCALERA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MoscaReflejos"
        component={MoscaReflejos}
        durationInFrames={Math.round(DURACION_MOSCA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChipTarjeta"
        component={ChipTarjeta}
        durationInFrames={Math.round(DURACION_CHIP_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CaraLuna"
        component={CaraLuna}
        durationInFrames={Math.round(DURACION_LUNA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PruebaEmbarazo"
        component={PruebaEmbarazo}
        durationInFrames={Math.round(DURACION_EMBARAZO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AnillosTinta"
        component={AnillosTinta}
        durationInFrames={Math.round(DURACION_VORTICE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TarjetaSim"
        component={TarjetaSim}
        durationInFrames={Math.round(DURACION_SIM_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LentesAgujeritos"
        component={LentesAgujeritos}
        durationInFrames={Math.round(DURACION_AGUJEROS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LentesTransitions"
        component={LentesTransitions}
        durationInFrames={Math.round(DURACION_FOTOCROM_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RetrovisorAuto"
        component={RetrovisorAuto}
        durationInFrames={Math.round(DURACION_RETROVISOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ConvertidorCatalitico"
        component={ConvertidorCatalitico}
        durationInFrames={Math.round(DURACION_CATALIZADOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BarcoFlota"
        component={BarcoFlota}
        durationInFrames={Math.round(DURACION_BARCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HelicopteroVuela"
        component={HelicopteroVuela}
        durationInFrames={Math.round(DURACION_HELICOPTERO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FrotarGolpe"
        component={FrotarGolpe}
        durationInFrames={Math.round(DURACION_COMPUERTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GuitarraAcustica"
        component={GuitarraAcustica}
        durationInFrames={Math.round(DURACION_GUITARRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlantaTrepadora"
        component={PlantaTrepadora}
        durationInFrames={Math.round(DURACION_TREPADORA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CaminarCirculos"
        component={CaminarCirculos}
        durationInFrames={Math.round(DURACION_CIRCULOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MemoriaUsb"
        component={MemoriaUsb}
        durationInFrames={Math.round(DURACION_FLASH_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BateriaLenta"
        component={BateriaLenta}
        durationInFrames={Math.round(DURACION_BATERIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LataAire"
        component={LataAire}
        durationInFrames={Math.round(DURACION_AIRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MetalMemoria"
        component={MetalMemoria}
        durationInFrames={Math.round(DURACION_NITINOL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Torquimetro"
        component={Torquimetro}
        durationInFrames={Math.round(DURACION_TORQUE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Limpiaparabrisas"
        component={Limpiaparabrisas}
        durationInFrames={Math.round(DURACION_PARABRISAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CelularVibra"
        component={CelularVibra}
        durationInFrames={Math.round(DURACION_VIBRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TermometroInfrarrojo"
        component={TermometroInfrarrojo}
        durationInFrames={Math.round(DURACION_INFRARROJO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PistolaSilicona"
        component={PistolaSilicona}
        durationInFrames={Math.round(DURACION_SILICONA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cortaunas"
        component={Cortaunas}
        durationInFrames={Math.round(DURACION_CORTAUNAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Dialisis"
        component={Dialisis}
        durationInFrames={Math.round(DURACION_DIALISIS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Oximetro"
        component={Oximetro}
        durationInFrames={Math.round(DURACION_OXIMETRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SirenaDoppler"
        component={SirenaDoppler}
        durationInFrames={Math.round(DURACION_DOPPLER_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LataAgitada"
        component={LataAgitada}
        durationInFrames={Math.round(DURACION_REFRESCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EncendedorPlasma"
        component={EncendedorPlasma}
        durationInFrames={Math.round(DURACION_PLASMA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VisionNocturna"
        component={VisionNocturna}
        durationInFrames={Math.round(DURACION_OSCURO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlumaFuente"
        component={PlumaFuente}
        durationInFrames={Math.round(DURACION_ESTILOGRAFICA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ZoomPeriscopio"
        component={ZoomPeriscopio}
        durationInFrames={Math.round(DURACION_PERISCOPIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PanzaRuge"
        component={PanzaRuge}
        durationInFrames={Math.round(DURACION_TRIPAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TorresAltaTension"
        component={TorresAltaTension}
        durationInFrames={Math.round(DURACION_TORRES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EspejismoCarretera"
        component={EspejismoCarretera}
        durationInFrames={Math.round(DURACION_ESPEJISMO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BuhoSilencio"
        component={BuhoSilencio}
        durationInFrames={Math.round(DURACION_BUHO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PuertaSensor"
        component={PuertaSensor}
        durationInFrames={Math.round(DURACION_PUERTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CloroManchas"
        component={CloroManchas}
        durationInFrames={Math.round(DURACION_CLORO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Sifon"
        component={Sifon}
        durationInFrames={Math.round(DURACION_SIFON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PantallaOreja"
        component={PantallaOreja}
        durationInFrames={Math.round(DURACION_PROXIMIDAD_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LunaAlejandose"
        component={LunaAlejandose}
        durationInFrames={Math.round(DURACION_LUNALEJA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FrenosCarbono"
        component={FrenosCarbono}
        durationInFrames={Math.round(DURACION_FRENOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChocolateCristales"
        component={ChocolateCristales}
        durationInFrames={Math.round(DURACION_CHOCOLATE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SierraSawstop"
        component={SierraSawstop}
        durationInFrames={Math.round(DURACION_SAWSTOP_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AguaOido"
        component={AguaOido}
        durationInFrames={Math.round(DURACION_GOTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PeajeRfid"
        component={PeajeRfid}
        durationInFrames={Math.round(DURACION_RFID_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CarbonSinLlama"
        component={CarbonSinLlama}
        durationInFrames={Math.round(DURACION_BRASAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GolpeBarbilla"
        component={GolpeBarbilla}
        durationInFrames={Math.round(DURACION_BARBILLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AlcantarillaRedonda"
        component={AlcantarillaRedonda}
        durationInFrames={Math.round(DURACION_ALCANTARILLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HologramaBillete"
        component={HologramaBillete}
        durationInFrames={Math.round(DURACION_HOLOGRAMA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JugoNaranja"
        component={JugoNaranja}
        durationInFrames={Math.round(DURACION_NARANJA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Taximetro"
        component={Taximetro}
        durationInFrames={Math.round(DURACION_TAXIMETRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ImanMartillo"
        component={ImanMartillo}
        durationInFrames={Math.round(DURACION_MARTILLO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CamaleonOjos"
        component={CamaleonOjos}
        durationInFrames={Math.round(DURACION_CAMALEON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CucharaOlla"
        component={CucharaOlla}
        durationInFrames={Math.round(DURACION_CUCHARA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LlorarNariz"
        component={LlorarNariz}
        durationInFrames={Math.round(DURACION_LAGRIMAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MotorPasos"
        component={MotorPasos}
        durationInFrames={Math.round(DURACION_STEPPER_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HeliceReves"
        component={HeliceReves}
        durationInFrames={Math.round(DURACION_ESTROBOSCOPIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cronostasis"
        component={Cronostasis}
        durationInFrames={Math.round(DURACION_CRONOSTASIS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LecheUht"
        component={LecheUht}
        durationInFrames={Math.round(DURACION_LECHEUHT_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TrenMaglev"
        component={TrenMaglev}
        durationInFrames={Math.round(DURACION_MAGLEV_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CortePapel"
        component={CortePapel}
        durationInFrames={Math.round(DURACION_PAPEL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cierrapuertas"
        component={Cierrapuertas}
        durationInFrames={Math.round(DURACION_CIERRAPUERTAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EsferasAsteroides"
        component={EsferasAsteroides}
        durationInFrames={Math.round(DURACION_ESFERAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CabezaExplosiva"
        component={CabezaExplosiva}
        durationInFrames={Math.round(DURACION_CABEZAEXPLOSIVA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Rotomartillo"
        component={Rotomartillo}
        durationInFrames={Math.round(DURACION_ROTOMARTILLO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DetectorCO"
        component={DetectorCO}
        durationInFrames={Math.round(DURACION_DETECTORCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DardoNerf"
        component={DardoNerf}
        durationInFrames={Math.round(DURACION_NERF_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SudorNervios"
        component={SudorNervios}
        durationInFrames={Math.round(DURACION_SUDORNERVIOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NivelBurbuja"
        component={NivelBurbuja}
        durationInFrames={Math.round(DURACION_NIVEL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EfectoLarsen"
        component={EfectoLarsen}
        durationInFrames={Math.round(DURACION_LARSEN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FlamencoRosa"
        component={FlamencoRosa}
        durationInFrames={Math.round(DURACION_FLAMENCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReversoresEmpuje"
        component={ReversoresEmpuje}
        durationInFrames={Math.round(DURACION_REVERSORES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EspaguetiTres"
        component={EspaguetiTres}
        durationInFrames={Math.round(DURACION_ESPAGUETI_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Fosfenos"
        component={Fosfenos}
        durationInFrames={Math.round(DURACION_FOSFENOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AceiteOlas"
        component={AceiteOlas}
        durationInFrames={Math.round(DURACION_ACEITE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RopaMojada"
        component={RopaMojada}
        durationInFrames={Math.round(DURACION_ROPAMOJADA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstrellaFugaz"
        component={EstrellaFugaz}
        durationInFrames={Math.round(DURACION_ESTRELLAFUGAZ_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JuegosFeria"
        component={JuegosFeria}
        durationInFrames={Math.round(DURACION_FERIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CargaInalambrica"
        component={CargaInalambrica}
        durationInFrames={Math.round(DURACION_QI_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="QuesoDerretido"
        component={QuesoDerretido}
        durationInFrames={Math.round(DURACION_QUESO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BolsaPapas"
        component={BolsaPapas}
        durationInFrames={Math.round(DURACION_PAPAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FrenosAbs"
        component={FrenosAbs}
        durationInFrames={Math.round(DURACION_ABS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MotorDiesel"
        component={MotorDiesel}
        durationInFrames={Math.round(DURACION_DIESEL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ViajeVuelta"
        component={ViajeVuelta}
        durationInFrames={Math.round(DURACION_VUELTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BuscaPolos"
        component={BuscaPolos}
        durationInFrames={Math.round(DURACION_BUSCAPOLOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SalOsmosis"
        component={SalOsmosis}
        durationInFrames={Math.round(DURACION_OSMOSIS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ampollas"
        component={Ampollas}
        durationInFrames={Math.round(DURACION_AMPOLLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Winglets"
        component={Winglets}
        durationInFrames={Math.round(DURACION_WINGLETS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstornudoOjos"
        component={EstornudoOjos}
        durationInFrames={Math.round(DURACION_ESTORNUDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AguacateCafe"
        component={AguacateCafe}
        durationInFrames={Math.round(DURACION_AGUACATE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LectorQr"
        component={LectorQr}
        durationInFrames={Math.round(DURACION_LECTORQR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MareoAuto"
        component={MareoAuto}
        durationInFrames={Math.round(DURACION_MAREO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PanalAbsorbe"
        component={PanalAbsorbe}
        durationInFrames={Math.round(DURACION_PANAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SierraYeso"
        component={SierraYeso}
        durationInFrames={Math.round(DURACION_YESO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CafeDerrama"
        component={CafeDerrama}
        durationInFrames={Math.round(DURACION_CAFEOLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstufaTermopar"
        component={EstufaTermopar}
        durationInFrames={Math.round(DURACION_TERMOPAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EfectoCoctel"
        component={EfectoCoctel}
        durationInFrames={Math.round(DURACION_COCTEL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChorroGotas"
        component={ChorroGotas}
        durationInFrames={Math.round(DURACION_CHORRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DolorEspejo"
        component={DolorEspejo}
        durationInFrames={Math.round(DURACION_ESPEJODOLOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BotellaPicada"
        component={BotellaPicada}
        durationInFrames={Math.round(DURACION_PICADA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VisorNocturno"
        component={VisorNocturno}
        durationInFrames={Math.round(DURACION_VISOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Amortiguador"
        component={Amortiguador}
        durationInFrames={Math.round(DURACION_AMORTIGUADOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LlaveStilson"
        component={LlaveStilson}
        durationInFrames={Math.round(DURACION_STILSON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LlaveCerradura"
        component={LlaveCerradura}
        durationInFrames={Math.round(DURACION_CERRADURA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PiedraRebota"
        component={PiedraRebota}
        durationInFrames={Math.round(DURACION_PIEDRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ControlRemoto"
        component={ControlRemoto}
        durationInFrames={Math.round(DURACION_CONTROL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CamaClavos"
        component={CamaClavos}
        durationInFrames={Math.round(DURACION_CLAVOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MiembroFantasma"
        component={MiembroFantasma}
        durationInFrames={Math.round(DURACION_FANTASMA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BotellaSoplado"
        component={BotellaSoplado}
        durationInFrames={Math.round(DURACION_PREFORMA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GatoCae"
        component={GatoCae}
        durationInFrames={Math.round(DURACION_GATO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CamaraClic"
        component={CamaraClic}
        durationInFrames={Math.round(DURACION_OBTURADOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PanDuro"
        component={PanDuro}
        durationInFrames={Math.round(DURACION_PANDURO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RadarPolicia"
        component={RadarPolicia}
        durationInFrames={Math.round(DURACION_RADAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SaciedadSemantica"
        component={SaciedadSemantica}
        durationInFrames={Math.round(DURACION_SACIEDAD_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PuenteColgante"
        component={PuenteColgante}
        durationInFrames={Math.round(DURACION_PUENTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CalentadorManos"
        component={CalentadorManos}
        durationInFrames={Math.round(DURACION_CALENTADOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TipoSangre"
        component={TipoSangre}
        durationInFrames={Math.round(DURACION_SANGRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Bumeran"
        component={Bumeran}
        durationInFrames={Math.round(DURACION_BUMERAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TigoVelocidad"
        component={TigoVelocidad}
        durationInFrames={Math.round(DURACION_TIGO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CoffeeDelight"
        component={CoffeeDelight}
        durationInFrames={Math.round(DURACION_COFFEE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DiscoDuro"
        component={DiscoDuro}
        durationInFrames={Math.round(DURACION_DISCODURO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TenedorMicroondas"
        component={TenedorMicroondas}
        durationInFrames={Math.round(DURACION_TENEDOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BolsaCuello"
        component={BolsaCuello}
        durationInFrames={Math.round(DURACION_BOLSA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PieSeis"
        component={PieSeis}
        durationInFrames={Math.round(DURACION_PIESEIS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ClasificadoraPapas"
        component={ClasificadoraPapas}
        durationInFrames={Math.round(DURACION_CLASIFICADORA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AguaAzul"
        component={AguaAzul}
        durationInFrames={Math.round(DURACION_AGUAAZUL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReflejoRodilla"
        component={ReflejoRodilla}
        durationInFrames={Math.round(DURACION_RODILLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Fluxometro"
        component={Fluxometro}
        durationInFrames={Math.round(DURACION_FLUXOMETRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CintaMetrica"
        component={CintaMetrica}
        durationInFrames={Math.round(DURACION_CINTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AguaTibia"
        component={AguaTibia}
        durationInFrames={Math.round(DURACION_ADAPTACION_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FormulaHumano"
        component={FormulaHumano}
        durationInFrames={Math.round(DURACION_FORMULA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TiburonGroenlandia"
        component={TiburonGroenlandia}
        durationInFrames={Math.round(DURACION_TIBURON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BotoxVeneno"
        component={BotoxVeneno}
        durationInFrames={Math.round(DURACION_BOTOX_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CongeladorLleno"
        component={CongeladorLleno}
        durationInFrames={Math.round(DURACION_CONGELADOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MandarinaGajos"
        component={MandarinaGajos}
        durationInFrames={Math.round(DURACION_MANDARINA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PapelAceite"
        component={PapelAceite}
        durationInFrames={Math.round(DURACION_PAPELACEITE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TresAspas"
        component={TresAspas}
        durationInFrames={Math.round(DURACION_ASPAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CuchilloCeramica"
        component={CuchilloCeramica}
        durationInFrames={Math.round(DURACION_CERAMICA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuesosBebe"
        component={HuesosBebe}
        durationInFrames={Math.round(DURACION_HUESOSBEBE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MaquinaCoser"
        component={MaquinaCoser}
        durationInFrames={Math.round(DURACION_MAQUINACOSER_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CafeBano"
        component={CafeBano}
        durationInFrames={Math.round(DURACION_CAFEBANO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FrenosAire"
        component={FrenosAire}
        durationInFrames={Math.round(DURACION_FRENOSAIRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShazamCancion"
        component={ShazamCancion}
        durationInFrames={Math.round(DURACION_SHAZAM_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NubePesa"
        component={NubePesa}
        durationInFrames={Math.round(DURACION_NUBEPESA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CorazonCansa"
        component={CorazonCansa}
        durationInFrames={Math.round(DURACION_CORAZON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TurboAuto"
        component={TurboAuto}
        durationInFrames={Math.round(DURACION_TURBO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuellasGemelos"
        component={HuellasGemelos}
        durationInFrames={Math.round(DURACION_HUELLAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RelojAutomatico"
        component={RelojAutomatico}
        durationInFrames={Math.round(DURACION_RELOJAUTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuevoCocido"
        component={HuevoCocido}
        durationInFrames={Math.round(DURACION_HUEVO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Titilan"
        component={Titilan}
        durationInFrames={Math.round(DURACION_TITILAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HieloTransparente"
        component={HieloTransparente}
        durationInFrames={Math.round(DURACION_HIELOTRANSP_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VidrioLiquido"
        component={VidrioLiquido}
        durationInFrames={Math.round(DURACION_VIDRIOLIQ_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OlorRecuerdo"
        component={OlorRecuerdo}
        durationInFrames={Math.round(DURACION_OLORREC_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FrutaMadura"
        component={FrutaMadura}
        durationInFrames={Math.round(DURACION_ETILENO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RuborHumano"
        component={RuborHumano}
        durationInFrames={Math.round(DURACION_RUBOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PuenteCongela"
        component={PuenteCongela}
        durationInFrames={Math.round(DURACION_PUENTEHIELO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AstronautaCrece"
        component={AstronautaCrece}
        durationInFrames={Math.round(DURACION_ASTRONAUTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TermostatoCera"
        component={TermostatoCera}
        durationInFrames={Math.round(DURACION_TERMOSTATO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalomitasGranos"
        component={PalomitasGranos}
        durationInFrames={Math.round(DURACION_PALOMITAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LactosaAdultos"
        component={LactosaAdultos}
        durationInFrames={Math.round(DURACION_LACTOSA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HieloFlota"
        component={HieloFlota}
        durationInFrames={Math.round(DURACION_HIELOFLOTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReflejoInmersion"
        component={ReflejoInmersion}
        durationInFrames={Math.round(DURACION_INMERSION_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MonedasCopa"
        component={MonedasCopa}
        durationInFrames={Math.round(DURACION_MONEDASCOPA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DesiertoNoche"
        component={DesiertoNoche}
        durationInFrames={Math.round(DURACION_DESIERTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HojasOtono"
        component={HojasOtono}
        durationInFrames={Math.round(DURACION_OTONO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ColumnasBasalto"
        component={ColumnasBasalto}
        durationInFrames={Math.round(DURACION_BASALTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BurbujasRedondas"
        component={BurbujasRedondas}
        durationInFrames={Math.round(DURACION_BURBUJAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OllaSeguros"
        component={OllaSeguros}
        durationInFrames={Math.round(DURACION_OLLASEGUROS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VelaEspacio"
        component={VelaEspacio}
        durationInFrames={Math.round(DURACION_VELAESPACIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AguaBlanca"
        component={AguaBlanca}
        durationInFrames={Math.round(DURACION_AGUABLANCA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BotonAscensor"
        component={BotonAscensor}
        durationInFrames={Math.round(DURACION_BOTONASCENSOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuevosNevera"
        component={HuevosNevera}
        durationInFrames={Math.round(DURACION_HUEVOSNEVERA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ModoAvion"
        component={ModoAvion}
        durationInFrames={Math.round(DURACION_MODOAVION_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ZanahoriaVista"
        component={ZanahoriaVista}
        durationInFrames={Math.round(DURACION_ZANAHORIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SinTraje"
        component={SinTraje}
        durationInFrames={Math.round(DURACION_SINTRAJE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Papel42"
        component={Papel42}
        durationInFrames={Math.round(DURACION_PAPEL42_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="KetchupSale"
        component={KetchupSale}
        durationInFrames={Math.round(DURACION_KETCHUP_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PuntoCiego"
        component={PuntoCiego}
        durationInFrames={Math.round(DURACION_PUNTOCIEGO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Arrocera"
        component={Arrocera}
        durationInFrames={Math.round(DURACION_ARROCERA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AlertaSismica"
        component={AlertaSismica}
        durationInFrames={Math.round(DURACION_ALERTASISMICA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CocaMc"
        component={CocaMc}
        durationInFrames={Math.round(DURACION_COCAMC_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WasabiFalso"
        component={WasabiFalso}
        durationInFrames={Math.round(DURACION_WASABI_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="InodoroAerosol"
        component={InodoroAerosol}
        durationInFrames={Math.round(DURACION_INODORO_AEROSOL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CoriolisEcuador"
        component={CoriolisEcuador}
        durationInFrames={Math.round(DURACION_CORIOLIS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BalaAire"
        component={BalaAire}
        durationInFrames={Math.round(DURACION_BALA_AIRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BasuraSol"
        component={BasuraSol}
        durationInFrames={Math.round(DURACION_BASURA_SOL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuevoGira"
        component={HuevoGira}
        durationInFrames={Math.round(DURACION_HUEVO_GIRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HojasTe"
        component={HojasTe}
        durationInFrames={Math.round(DURACION_HOJAS_TE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TortillaCal"
        component={TortillaCal}
        durationInFrames={Math.round(DURACION_TORTILLA_CAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CicloNasal"
        component={CicloNasal}
        durationInFrames={Math.round(DURACION_CICLO_NASAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TomateAvion"
        component={TomateAvion}
        durationInFrames={Math.round(DURACION_TOMATE_AVION_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PiedrasNavegantes"
        component={PiedrasNavegantes}
        durationInFrames={Math.round(DURACION_PIEDRAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstacionesColombia"
        component={EstacionesColombia}
        durationInFrames={Math.round(DURACION_ESTACIONES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RanaCristal"
        component={RanaCristal}
        durationInFrames={Math.round(DURACION_RANA_CRISTAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Moneda51"
        component={Moneda51}
        durationInFrames={Math.round(DURACION_MONEDA51_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WombatCubos"
        component={WombatCubos}
        durationInFrames={Math.round(DURACION_WOMBAT_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VacasCebra"
        component={VacasCebra}
        durationInFrames={Math.round(DURACION_VACAS_CEBRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FuegoAzul"
        component={FuegoAzul}
        durationInFrames={Math.round(DURACION_FUEGO_AZUL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PuertaOlvido"
        component={PuertaOlvido}
        durationInFrames={Math.round(DURACION_PUERTA_OLVIDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MapsTrafico"
        component={MapsTrafico}
        durationInFrames={Math.round(DURACION_MAPS_TRAFICO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SalRosa"
        component={SalRosa}
        durationInFrames={Math.round(DURACION_SAL_ROSA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlatanoDulces"
        component={PlatanoDulces}
        durationInFrames={Math.round(DURACION_PLATANO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Precio999"
        component={Precio999}
        durationInFrames={Math.round(DURACION_PRECIO999_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CasinoReloj"
        component={CasinoReloj}
        durationInFrames={Math.round(DURACION_CASINO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CerrarApps"
        component={CerrarApps}
        durationInFrames={Math.round(DURACION_CERRAR_APPS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Glutamato"
        component={Glutamato}
        durationInFrames={Math.round(DURACION_GLUTAMATO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MaicenaSolida"
        component={MaicenaSolida}
        durationInFrames={Math.round(DURACION_MAICENA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CocaLightFlota"
        component={CocaLightFlota}
        durationInFrames={Math.round(DURACION_COCA_LIGHT_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TostadaCae"
        component={TostadaCae}
        durationInFrames={Math.round(DURACION_TOSTADA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AguaMpemba"
        component={AguaMpemba}
        durationInFrames={Math.round(DURACION_MPEMBA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TierraSeDetiene"
        component={TierraSeDetiene}
        durationInFrames={Math.round(DURACION_TIERRA_DETIENE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AscensorCae"
        component={AscensorCae}
        durationInFrames={Math.round(DURACION_ASCENSOR_CAE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SolApaga"
        component={SolApaga}
        durationInFrames={Math.round(DURACION_SOL_APAGA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RayoDosVeces"
        component={RayoDosVeces}
        durationInFrames={Math.round(DURACION_RAYO_DOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ToroRojo"
        component={ToroRojo}
        durationInFrames={Math.round(DURACION_TORO_ROJO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VainillaCara"
        component={VainillaCara}
        durationInFrames={Math.round(DURACION_VAINILLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SurimiCangrejo"
        component={SurimiCangrejo}
        durationInFrames={Math.round(DURACION_SURIMI_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="QuesoCelulosa"
        component={QuesoCelulosa}
        durationInFrames={Math.round(DURACION_QUESO_CELULOSA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SalmonTenido"
        component={SalmonTenido}
        durationInFrames={Math.round(DURACION_SALMON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MosquitosExtintos"
        component={MosquitosExtintos}
        durationInFrames={Math.round(DURACION_MOSQUITOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TermostatoFalso"
        component={TermostatoFalso}
        durationInFrames={Math.round(DURACION_TERMOSTATO_FALSO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Descafeinado"
        component={Descafeinado}
        durationInFrames={Math.round(DURACION_DESCAFEINADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EspinacaHierro"
        component={EspinacaHierro}
        durationInFrames={Math.round(DURACION_ESPINACA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChicleTragado"
        component={ChicleTragado}
        durationInFrames={Math.round(DURACION_CHICLE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MonedaRascacielos"
        component={MonedaRascacielos}
        durationInFrames={Math.round(DURACION_MONEDA_ALTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CamelloJoroba"
        component={CamelloJoroba}
        durationInFrames={Math.round(DURACION_CAMELLO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MurallaEspacio"
        component={MurallaEspacio}
        durationInFrames={Math.round(DURACION_MURALLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GirasolSol"
        component={GirasolSol}
        durationInFrames={Math.round(DURACION_GIRASOL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TodosSaltan"
        component={TodosSaltan}
        durationInFrames={Math.round(DURACION_TODOS_SALTAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ManchaCafe"
        component={ManchaCafe}
        durationInFrames={Math.round(DURACION_MANCHA_CAFE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CerealJunta"
        component={CerealJunta}
        durationInFrames={Math.round(DURACION_CEREAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MayonesaCorta"
        component={MayonesaCorta}
        durationInFrames={Math.round(DURACION_MAYONESA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GloboFuego"
        component={GloboFuego}
        durationInFrames={Math.round(DURACION_GLOBO_FUEGO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GuinnessBurbujas"
        component={GuinnessBurbujas}
        durationInFrames={Math.round(DURACION_GUINNESS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PinaGelatina"
        component={PinaGelatina}
        durationInFrames={Math.round(DURACION_PINA_GELATINA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CarameloChispas"
        component={CarameloChispas}
        durationInFrames={Math.round(DURACION_CARAMELO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cremallera"
        component={Cremallera}
        durationInFrames={Math.round(DURACION_CREMALLERA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SemaforoSensor"
        component={SemaforoSensor}
        durationInFrames={Math.round(DURACION_SEMAFORO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VentanasAvion"
        component={VentanasAvion}
        durationInFrames={Math.round(DURACION_VENTANAS_AVION_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LataConcava"
        component={LataConcava}
        durationInFrames={Math.round(DURACION_LATA_CONCAVA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuevosMarrones"
        component={HuevosMarrones}
        durationInFrames={Math.round(DURACION_HUEVOS_MARRONES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TomateSinSabor"
        component={TomateSinSabor}
        durationInFrames={Math.round(DURACION_TOMATE_SIN_SABOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CocaVidrio"
        component={CocaVidrio}
        durationInFrames={Math.round(DURACION_COCA_VIDRIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ApioCalorias"
        component={ApioCalorias}
        durationInFrames={Math.round(DURACION_APIO_CALORIAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AranasDormir"
        component={AranasDormir}
        durationInFrames={Math.round(DURACION_ARANAS_DORMIR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AfeitarPelo"
        component={AfeitarPelo}
        durationInFrames={Math.round(DURACION_AFEITAR_PELO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PezMemoria"
        component={PezMemoria}
        durationInFrames={Math.round(DURACION_PEZ_MEMORIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MurcielagosCiegos"
        component={MurcielagosCiegos}
        durationInFrames={Math.round(DURACION_MURCIELAGOS_CIEGOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AvestruzCabeza"
        component={AvestruzCabeza}
        durationInFrames={Math.round(DURACION_AVESTRUZ_CABEZA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CucarachaBomba"
        component={CucarachaBomba}
        durationInFrames={Math.round(DURACION_CUCARACHA_BOMBA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LunaDesaparece"
        component={LunaDesaparece}
        durationInFrames={Math.round(DURACION_LUNA_DESAPARECE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AgujeroNegro"
        component={AgujeroNegro}
        durationInFrames={Math.round(DURACION_AGUJERO_NEGRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CucharadaEstrella"
        component={CucharadaEstrella}
        durationInFrames={Math.round(DURACION_CUCHARADA_ESTRELLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReactorNadar"
        component={ReactorNadar}
        durationInFrames={Math.round(DURACION_REACTOR_NADAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuracanBomba"
        component={HuracanBomba}
        durationInFrames={Math.round(DURACION_HURACAN_BOMBA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VolcanBasura"
        component={VolcanBasura}
        durationInFrames={Math.round(DURACION_VOLCAN_BASURA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArrozRecalentado"
        component={ArrozRecalentado}
        durationInFrames={Math.round(DURACION_ARROZ_RECALENTADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ParmesanoCristales"
        component={ParmesanoCristales}
        durationInFrames={Math.round(DURACION_PARMESANO_CRISTALES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TeCambiaColor"
        component={TeCambiaColor}
        durationInFrames={Math.round(DURACION_TE_CAMBIA_COLOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HieloSeco"
        component={HieloSeco}
        durationInFrames={Math.round(DURACION_HIELO_SECO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MentosCoca"
        component={MentosCoca}
        durationInFrames={Math.round(DURACION_MENTOS_COCA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PapaVerde"
        component={PapaVerde}
        durationInFrames={Math.round(DURACION_PAPA_VERDE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AluminioLado"
        component={AluminioLado}
        durationInFrames={Math.round(DURACION_ALUMINIO_LADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SalHervir"
        component={SalHervir}
        durationInFrames={Math.round(DURACION_SAL_HERVIR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BotijoFrio"
        component={BotijoFrio}
        durationInFrames={Math.round(DURACION_BOTIJO_FRIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuesoRisa"
        component={HuesoRisa}
        durationInFrames={Math.round(DURACION_HUESO_RISA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CerebroCongelado"
        component={CerebroCongelado}
        durationInFrames={Math.round(DURACION_CEREBRO_CONGELADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MentaFria"
        component={MentaFria}
        durationInFrames={Math.round(DURACION_MENTA_FRIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LenguaPoste"
        component={LenguaPoste}
        durationInFrames={Math.round(DURACION_LENGUA_POSTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VenasAzules"
        component={VenasAzules}
        durationInFrames={Math.round(DURACION_VENAS_AZULES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OlorLluvia"
        component={OlorLluvia}
        durationInFrames={Math.round(DURACION_OLOR_LLUVIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Velcro"
        component={Velcro}
        durationInFrames={Math.round(DURACION_VELCRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TermoCalor"
        component={TermoCalor}
        durationInFrames={Math.round(DURACION_TERMO_CALOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CodigoBarras"
        component={CodigoBarras}
        durationInFrames={Math.round(DURACION_CODIGO_BARRAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CajaNegra"
        component={CajaNegra}
        durationInFrames={Math.round(DURACION_CAJA_NEGRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cerillo"
        component={Cerillo}
        durationInFrames={Math.round(DURACION_CERILLO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DronGira"
        component={DronGira}
        durationInFrames={Math.round(DURACION_DRON_GIRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstacionNoCae"
        component={EstacionNoCae}
        durationInFrames={Math.round(DURACION_ESTACION_NO_CAE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FotosLuna"
        component={FotosLuna}
        durationInFrames={Math.round(DURACION_FOTOS_LUNA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerrosColor"
        component={PerrosColor}
        durationInFrames={Math.round(DURACION_PERROS_COLOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HeladoCastor"
        component={HeladoCastor}
        durationInFrames={Math.round(DURACION_HELADO_CASTOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CarneRoja"
        component={CarneRoja}
        durationInFrames={Math.round(DURACION_CARNE_ROJA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CerebroDiez"
        component={CerebroDiez}
        durationInFrames={Math.round(DURACION_CEREBRO_DIEZ_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LeerOscuras"
        component={LeerOscuras}
        durationInFrames={Math.round(DURACION_LEER_OSCURAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="UnasMuerto"
        component={UnasMuerto}
        durationInFrames={Math.round(DURACION_UNAS_MUERTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Sonambulo"
        component={Sonambulo}
        durationInFrames={Math.round(DURACION_SONAMBULO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SinDormir"
        component={SinDormir}
        durationInFrames={Math.round(DURACION_SIN_DORMIR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TeflonPegado"
        component={TeflonPegado}
        durationInFrames={Math.round(DURACION_TEFLON_PEGADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BaguetteCortes"
        component={BaguetteCortes}
        durationInFrames={Math.round(DURACION_BAGUETTE_CORTES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VibracionFantasma"
        component={VibracionFantasma}
        durationInFrames={Math.round(DURACION_VIBRACION_FANTASMA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FlatoCorrer"
        component={FlatoCorrer}
        durationInFrames={Math.round(DURACION_FLATO_CORRER_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BostezoContagio"
        component={BostezoContagio}
        durationInFrames={Math.round(DURACION_BOSTEZO_CONTAGIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DejaVu"
        component={DejaVu}
        durationInFrames={Math.round(DURACION_DEJA_VU_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OlorCasa"
        component={OlorCasa}
        durationInFrames={Math.round(DURACION_OLOR_CASA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CancionPegada"
        component={CancionPegada}
        durationInFrames={Math.round(DURACION_CANCION_PEGADA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TiempoVuela"
        component={TiempoVuela}
        durationInFrames={Math.round(DURACION_TIEMPO_VUELA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="UnasDominante"
        component={UnasDominante}
        durationInFrames={Math.round(DURACION_UNAS_DOMINANTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Hipo"
        component={Hipo}
        durationInFrames={Math.round(DURACION_HIPO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PielGallina"
        component={PielGallina}
        durationInFrames={Math.round(DURACION_PIEL_GALLINA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HambreEnojo"
        component={HambreEnojo}
        durationInFrames={Math.round(DURACION_HAMBRE_ENOJO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VozManana"
        component={VozManana}
        durationInFrames={Math.round(DURACION_VOZ_MANANA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RascarPicor"
        component={RascarPicor}
        durationInFrames={Math.round(DURACION_RASCAR_PICOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VerBajoAgua"
        component={VerBajoAgua}
        durationInFrames={Math.round(DURACION_VER_BAJO_AGUA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LunaEnorme"
        component={LunaEnorme}
        durationInFrames={Math.round(DURACION_LUNA_ENORME_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Vantablack"
        component={Vantablack}
        durationInFrames={Math.round(DURACION_VANTABLACK_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ColorMagenta"
        component={ColorMagenta}
        durationInFrames={Math.round(DURACION_COLOR_MAGENTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Pareidolia"
        component={Pareidolia}
        durationInFrames={Math.round(DURACION_PAREIDOLIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AzulAntiguo"
        component={AzulAntiguo}
        durationInFrames={Math.round(DURACION_AZUL_ANTIGUO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FaceId"
        component={FaceId}
        durationInFrames={Math.round(DURACION_FACE_ID_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Acelerometro"
        component={Acelerometro}
        durationInFrames={Math.round(DURACION_ACELEROMETRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TintaElectronica"
        component={TintaElectronica}
        durationInFrames={Math.round(DURACION_TINTA_ELECTRONICA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RelojArena"
        component={RelojArena}
        durationInFrames={Math.round(DURACION_RELOJ_ARENA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstelaAvion"
        component={EstelaAvion}
        durationInFrames={Math.round(DURACION_ESTELA_AVION_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BulboBarco"
        component={BulboBarco}
        durationInFrames={Math.round(DURACION_BULBO_BARCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BalastoVias"
        component={BalastoVias}
        durationInFrames={Math.round(DURACION_BALASTO_VIAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GloboAerostatico"
        component={GloboAerostatico}
        durationInFrames={Math.round(DURACION_GLOBO_AEROSTATICO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LucesAvion"
        component={LucesAvion}
        durationInFrames={Math.round(DURACION_LUCES_AVION_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CandadoAgujero"
        component={CandadoAgujero}
        durationInFrames={Math.round(DURACION_CANDADO_AGUJERO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VentiladorDormir"
        component={VentiladorDormir}
        durationInFrames={Math.round(DURACION_VENTILADOR_DORMIR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CablesEnredan"
        component={CablesEnredan}
        durationInFrames={Math.round(DURACION_CABLES_ENREDAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LanaEncoge"
        component={LanaEncoge}
        durationInFrames={Math.round(DURACION_LANA_ENCOGE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AguaOxigenada"
        component={AguaOxigenada}
        durationInFrames={Math.round(DURACION_AGUA_OXIGENADA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OrigamiEspacio"
        component={OrigamiEspacio}
        durationInFrames={Math.round(DURACION_ORIGAMI_ESPACIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LapizEspacio"
        component={LapizEspacio}
        durationInFrames={Math.round(DURACION_LAPIZ_ESPACIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LibroViejo"
        component={LibroViejo}
        durationInFrames={Math.round(DURACION_LIBRO_VIEJO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CanoCristales"
        component={CanoCristales}
        durationInFrames={Math.round(DURACION_CANO_CRISTALES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="UyuniEspejo"
        component={UyuniEspejo}
        durationInFrames={Math.round(DURACION_UYUNI_ESPEJO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Pororoca"
        component={Pororoca}
        durationInFrames={Math.round(DURACION_POROROCA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Atrapanieblas"
        component={Atrapanieblas}
        durationInFrames={Math.round(DURACION_ATRAPANIEBLAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SaltoAngel"
        component={SaltoAngel}
        durationInFrames={Math.round(DURACION_SALTO_ANGEL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PeritoMoreno"
        component={PeritoMoreno}
        durationInFrames={Math.round(DURACION_PERITO_MORENO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DunasCantan"
        component={DunasCantan}
        durationInFrames={Math.round(DURACION_DUNAS_CANTAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GlaciarSangra"
        component={GlaciarSangra}
        durationInFrames={Math.round(DURACION_GLACIAR_SANGRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CraterDarvaza"
        component={CraterDarvaza}
        durationInFrames={Math.round(DURACION_CRATER_DARVAZA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BahiaBrilla"
        component={BahiaBrilla}
        durationInFrames={Math.round(DURACION_BAHIA_BRILLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Geiser"
        component={Geiser}
        durationInFrames={Math.round(DURACION_GEISER_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EverestCrece"
        component={EverestCrece}
        durationInFrames={Math.round(DURACION_EVEREST_CRECE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SaharaVerde"
        component={SaharaVerde}
        durationInFrames={Math.round(DURACION_SAHARA_VERDE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NazareOlas"
        component={NazareOlas}
        durationInFrames={Math.round(DURACION_NAZARE_OLAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Sauna90"
        component={Sauna90}
        durationInFrames={Math.round(DURACION_SAUNA_90_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Oymyakon"
        component={Oymyakon}
        durationInFrames={Math.round(DURACION_OYMYAKON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TunelAzul"
        component={TunelAzul}
        durationInFrames={Math.round(DURACION_TUNEL_AZUL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Yakhchal"
        component={Yakhchal}
        durationInFrames={Math.round(DURACION_YAKHCHAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cigarras17"
        component={Cigarras17}
        durationInFrames={Math.round(DURACION_CIGARRAS_17_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LuciernagasSincronia"
        component={LuciernagasSincronia}
        durationInFrames={Math.round(DURACION_LUCIERNAGAS_SINCRONIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PulpoCorazones"
        component={PulpoCorazones}
        durationInFrames={Math.round(DURACION_PULPO_CORAZONES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JirafaMareo"
        component={JirafaMareo}
        durationInFrames={Math.round(DURACION_JIRAFA_MAREO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Basilisco"
        component={Basilisco}
        durationInFrames={Math.round(DURACION_BASILISCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Tardigrado"
        component={Tardigrado}
        durationInFrames={Math.round(DURACION_TARDIGRADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MedusaInmortal"
        component={MedusaInmortal}
        durationInFrames={Math.round(DURACION_MEDUSA_INMORTAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AbejasHexagono"
        component={AbejasHexagono}
        durationInFrames={Math.round(DURACION_ABEJAS_HEXAGONO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PinguinoPatas"
        component={PinguinoPatas}
        durationInFrames={Math.round(DURACION_PINGUINO_PATAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ronroneo"
        component={Ronroneo}
        durationInFrames={Math.round(DURACION_RONRONEO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DelfinDormir"
        component={DelfinDormir}
        durationInFrames={Math.round(DURACION_DELFIN_DORMIR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PajarosV"
        component={PajarosV}
        durationInFrames={Math.round(DURACION_PAJAROS_V_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AbejaMuere"
        component={AbejaMuere}
        durationInFrames={Math.round(DURACION_ABEJA_MUERE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GeckoTecho"
        component={GeckoTecho}
        durationInFrames={Math.round(DURACION_GECKO_TECHO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PulgaSalto"
        component={PulgaSalto}
        durationInFrames={Math.round(DURACION_PULGA_SALTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EscarabajoBombardero"
        component={EscarabajoBombardero}
        durationInFrames={Math.round(DURACION_ESCARABAJO_BOMBARDERO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ajolote"
        component={Ajolote}
        durationInFrames={Math.round(DURACION_AJOLOTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Colibri"
        component={Colibri}
        durationInFrames={Math.round(DURACION_COLIBRI_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OsoPolar"
        component={OsoPolar}
        durationInFrames={Math.round(DURACION_OSO_POLAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MariposaMonarca"
        component={MariposaMonarca}
        durationInFrames={Math.round(DURACION_MARIPOSA_MONARCA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LlorarEspacio"
        component={LlorarEspacio}
        durationInFrames={Math.round(DURACION_LLORAR_ESPACIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlumaMartillo"
        component={PlumaMartillo}
        durationInFrames={Math.round(DURACION_PLUMA_MARTILLO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VenusDia"
        component={VenusDia}
        durationInFrames={Math.round(DURACION_VENUS_DIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CieloVioleta"
        component={CieloVioleta}
        durationInFrames={Math.round(DURACION_CIELO_VIOLETA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Bisiesto"
        component={Bisiesto}
        durationInFrames={Math.round(DURACION_BISIESTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ConcretoRomano"
        component={ConcretoRomano}
        durationInFrames={Math.round(DURACION_CONCRETO_ROMANO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SalidaVerde"
        component={SalidaVerde}
        durationInFrames={Math.round(DURACION_SALIDA_VERDE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TecladoQwerty"
        component={TecladoQwerty}
        durationInFrames={Math.round(DURACION_TECLADO_QWERTY_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LagoRosa"
        component={LagoRosa}
        durationInFrames={Math.round(DURACION_LAGOROSA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerroNorte"
        component={PerroNorte}
        durationInFrames={Math.round(DURACION_PERRONORTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuevoEquinoccio"
        component={HuevoEquinoccio}
        durationInFrames={Math.round(DURACION_HUEVOEQUINOCCIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CacioPepe"
        component={CacioPepe}
        durationInFrames={Math.round(DURACION_CACIOPEPE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EsparragoOrina"
        component={EsparragoOrina}
        durationInFrames={Math.round(DURACION_ESPARRAGOORINA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RemolachaOrina"
        component={RemolachaOrina}
        durationInFrames={Math.round(DURACION_REMOLACHAORINA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OjosBebes"
        component={OjosBebes}
        durationInFrames={Math.round(DURACION_OJOSBEBES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MesasIguales"
        component={MesasIguales}
        durationInFrames={Math.round(DURACION_MESASIGUALES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VestidoAzul"
        component={VestidoAzul}
        durationInFrames={Math.round(DURACION_VESTIDOAZUL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ParedMueve"
        component={ParedMueve}
        durationInFrames={Math.round(DURACION_PAREDMUEVE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OlorNuevo"
        component={OlorNuevo}
        durationInFrames={Math.round(DURACION_OLORNUEVO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CenoteRio"
        component={CenoteRio}
        durationInFrames={Math.round(DURACION_CENOTERIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DesiertoFlorido"
        component={DesiertoFlorido}
        durationInFrames={Math.round(DURACION_DESIERTOFLORIDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MetanoHielo"
        component={MetanoHielo}
        durationInFrames={Math.round(DURACION_METANOHIELO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RioTinto"
        component={RioTinto}
        durationInFrames={Math.round(DURACION_RIOTINTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Lencois"
        component={Lencois}
        durationInFrames={Math.round(DURACION_LENCOIS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PanVolcan"
        component={PanVolcan}
        durationInFrames={Math.round(DURACION_PANVOLCAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EspejosPueblo"
        component={EspejosPueblo}
        durationInFrames={Math.round(DURACION_ESPEJOSPUEBLO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PueblosBlancos"
        component={PueblosBlancos}
        durationInFrames={Math.round(DURACION_PUEBLOSBLANCOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ElNino"
        component={ElNino}
        durationInFrames={Math.round(DURACION_ELNINO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TerremotoChile"
        component={TerremotoChile}
        durationInFrames={Math.round(DURACION_TERREMOTOCHILE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TorresViento"
        component={TorresViento}
        durationInFrames={Math.round(DURACION_TORRESVIENTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TortugaCloaca"
        component={TortugaCloaca}
        durationInFrames={Math.round(DURACION_TORTUGACLOACA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HormigaCaida"
        component={HormigaCaida}
        durationInFrames={Math.round(DURACION_HORMIGACAIDA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AranaRed"
        component={AranaRed}
        durationInFrames={Math.round(DURACION_ARANARED_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PezSangreTransparente"
        component={PezSangreTransparente}
        durationInFrames={Math.round(DURACION_PEZSANGRETRANSPA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SalmonRio"
        component={SalmonRio}
        durationInFrames={Math.round(DURACION_SALMONRIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GatoPepino"
        component={GatoPepino}
        durationInFrames={Math.round(DURACION_GATOPEPINO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PepinoExplosivo"
        component={PepinoExplosivo}
        durationInFrames={Math.round(DURACION_PEPINOEXPLOSIVO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DienteLeon"
        component={DienteLeon}
        durationInFrames={Math.round(DURACION_DIENTELEON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Capullo"
        component={Capullo}
        durationInFrames={Math.round(DURACION_CAPULLO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LenguaRana"
        component={LenguaRana}
        durationInFrames={Math.round(DURACION_LENGUARANA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ColMofeta"
        component={ColMofeta}
        durationInFrames={Math.round(DURACION_COLMOFETA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FrijolSaltarin"
        component={FrijolSaltarin}
        durationInFrames={Math.round(DURACION_FRIJOLSALTARIN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Arbol40Frutas"
        component={Arbol40Frutas}
        durationInFrames={Math.round(DURACION_ARBOL40FRUTAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Perezoso"
        component={Perezoso}
        durationInFrames={Math.round(DURACION_PEREZOSO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DelfinRosado"
        component={DelfinRosado}
        durationInFrames={Math.round(DURACION_DELFINROSADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HormigaAgricultora"
        component={HormigaAgricultora}
        durationInFrames={Math.round(DURACION_HORMIGAAGRICULTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OrinaEspacio"
        component={OrinaEspacio}
        durationInFrames={Math.round(DURACION_ORINAESPACIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MontanaFrio"
        component={MontanaFrio}
        durationInFrames={Math.round(DURACION_MONTANAFRIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstrellaMuerta"
        component={EstrellaMuerta}
        durationInFrames={Math.round(DURACION_ESTRELLAMUERTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Eclipse2027"
        component={Eclipse2027}
        durationInFrames={Math.round(DURACION_ECLIPSE2027_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CoheteEcuador"
        component={CoheteEcuador}
        durationInFrames={Math.round(DURACION_COHETEECUADOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BasuraEspacial"
        component={BasuraEspacial}
        durationInFrames={Math.round(DURACION_BASURAESPACIAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeteoritoFrio"
        component={MeteoritoFrio}
        durationInFrames={Math.round(DURACION_METEORITOFRIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LunaSangre"
        component={LunaSangre}
        durationInFrames={Math.round(DURACION_LUNASANGRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GranizoGigante"
        component={GranizoGigante}
        durationInFrames={Math.round(DURACION_GRANIZOGIGANTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArcoirisCirculo"
        component={ArcoirisCirculo}
        durationInFrames={Math.round(DURACION_ARCOIRISCIRCULO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MarSalado"
        component={MarSalado}
        durationInFrames={Math.round(DURACION_MARSALADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArenaPie"
        component={ArenaPie}
        durationInFrames={Math.round(DURACION_ARENAPIE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CdmxHunde"
        component={CdmxHunde}
        durationInFrames={Math.round(DURACION_CDMXHUNDE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VeneciaPilotes"
        component={VeneciaPilotes}
        durationInFrames={Math.round(DURACION_VENECIAPILOTES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HolandaMar"
        component={HolandaMar}
        durationInFrames={Math.round(DURACION_HOLANDAMAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AmsterdamCasas"
        component={AmsterdamCasas}
        durationInFrames={Math.round(DURACION_AMSTERDAMCASAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EiffelCrece"
        component={EiffelCrece}
        durationInFrames={Math.round(DURACION_EIFFELCRECE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PiramidesArena"
        component={PiramidesArena}
        durationInFrames={Math.round(DURACION_PIRAMIDESARENA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MachuPicchu"
        component={MachuPicchu}
        durationInFrames={Math.round(DURACION_MACHUPICCHU_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AislamientoSismico"
        component={AislamientoSismico}
        durationInFrames={Math.round(DURACION_AISLAMIENTOSISMICO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BurjViento"
        component={BurjViento}
        durationInFrames={Math.round(DURACION_BURJVIENTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShinkansenPajaro"
        component={ShinkansenPajaro}
        durationInFrames={Math.round(DURACION_SHINKANSENPAJARO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CarreteraMusical"
        component={CarreteraMusical}
        durationInFrames={Math.round(DURACION_CARRETERAMUSICAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Momias"
        component={Momias}
        durationInFrames={Math.round(DURACION_MOMIAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="QuirofanoVerde"
        component={QuirofanoVerde}
        durationInFrames={Math.round(DURACION_QUIROFANOVERDE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ParacaidasAvion"
        component={ParacaidasAvion}
        durationInFrames={Math.round(DURACION_PARACAIDASAVION_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PilotosComida"
        component={PilotosComida}
        durationInFrames={Math.round(DURACION_PILOTOSCOMIDA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SesentaMinutos"
        component={SesentaMinutos}
        durationInFrames={Math.round(DURACION_SESENTAMINUTOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MaydaySos"
        component={MaydaySos}
        durationInFrames={Math.round(DURACION_MAYDAYSOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TruchaMuerta"
        component={TruchaMuerta}
        durationInFrames={Math.round(DURACION_TRUCHAMUERTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PatitosFila"
        component={PatitosFila}
        durationInFrames={Math.round(DURACION_PATITOSFILA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CucharaSal"
        component={CucharaSal}
        durationInFrames={Math.round(DURACION_CUCHARASAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LamerRocas"
        component={LamerRocas}
        durationInFrames={Math.round(DURACION_LAMERROCAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RioHierve"
        component={RioHierve}
        durationInFrames={Math.round(DURACION_RIOHIERVE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LagoNyos"
        component={LagoNyos}
        durationInFrames={Math.round(DURACION_LAGONYOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OjoSahara"
        component={OjoSahara}
        durationInFrames={Math.round(DURACION_OJOSAHARA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="IslaSerpientes"
        component={IslaSerpientes}
        durationInFrames={Math.round(DURACION_ISLASERPIENTES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LluviaPeces"
        component={LluviaPeces}
        durationInFrames={Math.round(DURACION_LLUVIAPECES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChichenEco"
        component={ChichenEco}
        durationInFrames={Math.round(DURACION_CHICHENECO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NazcaLineas"
        component={NazcaLineas}
        durationInFrames={Math.round(DURACION_NAZCALINEAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MoaiCaminan"
        component={MoaiCaminan}
        durationInFrames={Math.round(DURACION_MOAICAMINAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Derinkuyu"
        component={Derinkuyu}
        durationInFrames={Math.round(DURACION_DERINKUYU_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BosqueTorcido"
        component={BosqueTorcido}
        durationInFrames={Math.round(DURACION_BOSQUETORCIDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArbolDragon"
        component={ArbolDragon}
        durationInFrames={Math.round(DURACION_ARBOLDRAGON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SecuoyaFuego"
        component={SecuoyaFuego}
        durationInFrames={Math.round(DURACION_SECUOYAFUEGO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BambuCrece"
        component={BambuCrece}
        durationInFrames={Math.round(DURACION_BAMBUCRECE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Fugu"
        component={Fugu}
        durationInFrames={Math.round(DURACION_FUGU_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RanaCongelada"
        component={RanaCongelada}
        durationInFrames={Math.round(DURACION_RANACONGELADA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NutriasManos"
        component={NutriasManos}
        durationInFrames={Math.round(DURACION_NUTRIASMANOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HormigasBalsa"
        component={HormigasBalsa}
        durationInFrames={Math.round(DURACION_HORMIGASBALSA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CuervosCaras"
        component={CuervosCaras}
        durationInFrames={Math.round(DURACION_CUERVOSCARAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CocodriloLagrimas"
        component={CocodriloLagrimas}
        durationInFrames={Math.round(DURACION_COCODRILOLAGRIMAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="KiwiHuevo"
        component={KiwiHuevo}
        durationInFrames={Math.round(DURACION_KIWIHUEVO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ElefanteSalta"
        component={ElefanteSalta}
        durationInFrames={Math.round(DURACION_ELEFANTESALTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CieloOscuro"
        component={CieloOscuro}
        durationInFrames={Math.round(DURACION_CIELOOSCURO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GpsRelatividad"
        component={GpsRelatividad}
        durationInFrames={Math.round(DURACION_GPSRELATIVIDAD_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NieveSilencio"
        component={NieveSilencio}
        durationInFrames={Math.round(DURACION_NIEVESILENCIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CoposSeis"
        component={CoposSeis}
        durationInFrames={Math.round(DURACION_COPOSSEIS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RelampagoVolcan"
        component={RelampagoVolcan}
        durationInFrames={Math.round(DURACION_RELAMPAGOVOLCAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RayoVerde"
        component={RayoVerde}
        durationInFrames={Math.round(DURACION_RAYOVERDE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CosquillasSolo"
        component={CosquillasSolo}
        durationInFrames={Math.round(DURACION_COSQUILLASSOLO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OmbligoPelusa"
        component={OmbligoPelusa}
        durationInFrames={Math.round(DURACION_OMBLIGOPELUSA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Zurdos"
        component={Zurdos}
        durationInFrames={Math.round(DURACION_ZURDOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OjosRojosFoto"
        component={OjosRojosFoto}
        durationInFrames={Math.round(DURACION_OJOSROJOSFOTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LucesNavidad"
        component={LucesNavidad}
        durationInFrames={Math.round(DURACION_LUCESNAVIDAD_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Nochebuena"
        component={Nochebuena}
        durationInFrames={Math.round(DURACION_NOCHEBUENA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FuegosColores"
        component={FuegosColores}
        durationInFrames={Math.round(DURACION_FUEGOSCOLORES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RenosOjos"
        component={RenosOjos}
        durationInFrames={Math.round(DURACION_RENOSOJOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BengalaChispas"
        component={BengalaChispas}
        durationInFrames={Math.round(DURACION_BENGALACHISPAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PinoInvierno"
        component={PinoInvierno}
        durationInFrames={Math.round(DURACION_PINOINVIERNO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AnillaLata"
        component={AnillaLata}
        durationInFrames={Math.round(DURACION_ANILLALATA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BoliTapa"
        component={BoliTapa}
        durationInFrames={Math.round(DURACION_BOLITAPA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JeanBolsillo"
        component={JeanBolsillo}
        durationInFrames={Math.round(DURACION_JEANBOLSILLO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TenisOjal"
        component={TenisOjal}
        durationInFrames={Math.round(DURACION_TENISOJAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FrascoTapa"
        component={FrascoTapa}
        durationInFrames={Math.round(DURACION_FRASCOTAPA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ImanNevera"
        component={ImanNevera}
        durationInFrames={Math.round(DURACION_IMANNEVERA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SillaGas"
        component={SillaGas}
        durationInFrames={Math.round(DURACION_SILLAGAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Oxigeno5s"
        component={Oxigeno5s}
        durationInFrames={Math.round(DURACION_OXIGENO5S_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AguaMarBeber"
        component={AguaMarBeber}
        durationInFrames={Math.round(DURACION_AGUAMARBEBER_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Caida10km"
        component={Caida10km}
        durationInFrames={Math.round(DURACION_CAIDA10KM_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuevoFlota"
        component={HuevoFlota}
        durationInFrames={Math.round(DURACION_HUEVOFLOTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AceiteSalta"
        component={AceiteSalta}
        durationInFrames={Math.round(DURACION_ACEITESALTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MaizPelos"
        component={MaizPelos}
        durationInFrames={Math.round(DURACION_MAIZPELOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlatanoCurvo"
        component={PlatanoCurvo}
        durationInFrames={Math.round(DURACION_PLATANOCURVO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FresaFalsa"
        component={FresaFalsa}
        durationInFrames={Math.round(DURACION_FRESAFALSA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="QuesoAgujeros"
        component={QuesoAgujeros}
        durationInFrames={Math.round(DURACION_QUESOAGUJEROS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChocolatePerro"
        component={ChocolatePerro}
        durationInFrames={Math.round(DURACION_CHOCOLATEPERRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AjoAzul"
        component={AjoAzul}
        durationInFrames={Math.round(DURACION_AJOAZUL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HieloCruje"
        component={HieloCruje}
        durationInFrames={Math.round(DURACION_HIELOCRUJE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ComerNadar"
        component={ComerNadar}
        durationInFrames={Math.round(DURACION_COMERNADAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PeloMojado"
        component={PeloMojado}
        durationInFrames={Math.round(DURACION_PELOMOJADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ElefanteRaton"
        component={ElefanteRaton}
        durationInFrames={Math.round(DURACION_ELEFANTERATON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Lemmings"
        component={Lemmings}
        durationInFrames={Math.round(DURACION_LEMMINGS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerroSudor"
        component={PerroSudor}
        durationInFrames={Math.round(DURACION_PERROSUDOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PatoEco"
        component={PatoEco}
        durationInFrames={Math.round(DURACION_PATOECO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AbejorroVuela"
        component={AbejorroVuela}
        durationInFrames={Math.round(DURACION_ABEJORROVUELA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LenguaEnrollar"
        component={LenguaEnrollar}
        durationInFrames={Math.round(DURACION_LENGUAENROLLAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OrejasCrecen"
        component={OrejasCrecen}
        durationInFrames={Math.round(DURACION_OREJASCRECEN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NapoleonBajo"
        component={NapoleonBajo}
        durationInFrames={Math.round(DURACION_NAPOLEONBAJO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VikingosCuernos"
        component={VikingosCuernos}
        durationInFrames={Math.round(DURACION_VIKINGOSCUERNOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EinsteinReprobo"
        component={EinsteinReprobo}
        durationInFrames={Math.round(DURACION_EINSTEINREPROBO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TierraPlanaColon"
        component={TierraPlanaColon}
        durationInFrames={Math.round(DURACION_TIERRAPLANACOLON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EfectoMandela"
        component={EfectoMandela}
        durationInFrames={Math.round(DURACION_EFECTOMANDELA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GallinaMike"
        component={GallinaMike}
        durationInFrames={Math.round(DURACION_GALLINAMIKE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GuerraEmus"
        component={GuerraEmus}
        durationInFrames={Math.round(DURACION_GUERRAEMUS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlagaBaile"
        component={PlagaBaile}
        durationInFrames={Math.round(DURACION_PLAGABAILE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MelazaBoston"
        component={MelazaBoston}
        durationInFrames={Math.round(DURACION_MELAZABOSTON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DiasPerdidos"
        component={DiasPerdidos}
        durationInFrames={Math.round(DURACION_DIASPERDIDOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalomasMisiles"
        component={PalomasMisiles}
        durationInFrames={Math.round(DURACION_PALOMASMISILES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OirTemperatura"
        component={OirTemperatura}
        durationInFrames={Math.round(DURACION_OIRTEMPERATURA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OrejasCalientes"
        component={OrejasCalientes}
        durationInFrames={Math.round(DURACION_OREJASCALIENTES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EscalofrioPis"
        component={EscalofrioPis}
        durationInFrames={Math.round(DURACION_ESCALOFRIOPIS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SacudidaSueno"
        component={SacudidaSueno}
        durationInFrames={Math.round(DURACION_SACUDIDASUENO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CanasEstres"
        component={CanasEstres}
        durationInFrames={Math.round(DURACION_CANASESTRES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ParpadoTiembla"
        component={ParpadoTiembla}
        durationInFrames={Math.round(DURACION_PARPADOTIEMBLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CebollaLlorar"
        component={CebollaLlorar}
        durationInFrames={Math.round(DURACION_CEBOLLALLORAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PiernaDormida"
        component={PiernaDormida}
        durationInFrames={Math.round(DURACION_PIERNADORMIDA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MareoVueltas"
        component={MareoVueltas}
        durationInFrames={Math.round(DURACION_MAREOVUELTAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FuerzaHisterica"
        component={FuerzaHisterica}
        durationInFrames={Math.round(DURACION_FUERZAHISTERICA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LenguaMapa"
        component={LenguaMapa}
        durationInFrames={Math.round(DURACION_LENGUAMAPA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MoretonColores"
        component={MoretonColores}
        durationInFrames={Math.round(DURACION_MORETONCOLORES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PecasSol"
        component={PecasSol}
        durationInFrames={Math.round(DURACION_PECASSOL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OchoVasos"
        component={OchoVasos}
        durationInFrames={Math.round(DURACION_OCHOVASOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AzucarNinos"
        component={AzucarNinos}
        durationInFrames={Math.round(DURACION_AZUCARNINOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FrioResfriado"
        component={FrioResfriado}
        durationInFrames={Math.round(DURACION_FRIORESFRIADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GatoCajas"
        component={GatoCajas}
        durationInFrames={Math.round(DURACION_GATOCAJAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerroCola"
        component={PerroCola}
        durationInFrames={Math.round(DURACION_PERROCOLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LapaDientes"
        component={LapaDientes}
        durationInFrames={Math.round(DURACION_LAPADIENTES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NarvalColmillo"
        component={NarvalColmillo}
        durationInFrames={Math.round(DURACION_NARVALCOLMILLO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CamaronMantis"
        component={CamaronMantis}
        durationInFrames={Math.round(DURACION_CAMARONMANTIS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ornitorrinco"
        component={Ornitorrinco}
        durationInFrames={Math.round(DURACION_ORNITORRINCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="KoalaHuellas"
        component={KoalaHuellas}
        durationInFrames={Math.round(DURACION_KOALAHUELLAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ElefantePies"
        component={ElefantePies}
        durationInFrames={Math.round(DURACION_ELEFANTEPIES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HipopotamoSudor"
        component={HipopotamoSudor}
        durationInFrames={Math.round(DURACION_HIPOPOTAMOSUDOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MoscaPatas"
        component={MoscaPatas}
        durationInFrames={Math.round(DURACION_MOSCAPATAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LombrizCortada"
        component={LombrizCortada}
        durationInFrames={Math.round(DURACION_LOMBRIZCORTADA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GalloCanta"
        component={GalloCanta}
        durationInFrames={Math.round(DURACION_GALLOCANTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArdillaBellotas"
        component={ArdillaBellotas}
        durationInFrames={Math.round(DURACION_ARDILLABELLOTAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AbejaBaile"
        component={AbejaBaile}
        durationInFrames={Math.round(DURACION_ABEJABAILE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BallenaExplota"
        component={BallenaExplota}
        durationInFrames={Math.round(DURACION_BALLENAEXPLOTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CleopatraTiempo"
        component={CleopatraTiempo}
        durationInFrames={Math.round(DURACION_CLEOPATRATIEMPO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OxfordAztecas"
        component={OxfordAztecas}
        durationInFrames={Math.round(DURACION_OXFORDAZTECAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TiburonArboles"
        component={TiburonArboles}
        durationInFrames={Math.round(DURACION_TIBURONARBOLES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MamutPiramides"
        component={MamutPiramides}
        durationInFrames={Math.round(DURACION_MAMUTPIRAMIDES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GuerraCorta"
        component={GuerraCorta}
        durationInFrames={Math.round(DURACION_GUERRACORTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DoncellaHierro"
        component={DoncellaHierro}
        durationInFrames={Math.round(DURACION_DONCELLAHIERRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NewtonManzana"
        component={NewtonManzana}
        durationInFrames={Math.round(DURACION_NEWTONMANZANA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EdisonBombilla"
        component={EdisonBombilla}
        durationInFrames={Math.round(DURACION_EDISONBOMBILLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PhineasGage"
        component={PhineasGage}
        durationInFrames={Math.round(DURACION_PHINEASGAGE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BombillaCentenaria"
        component={BombillaCentenaria}
        durationInFrames={Math.round(DURACION_BOMBILLACENTENARIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AnoSinVerano"
        component={AnoSinVerano}
        durationInFrames={Math.round(DURACION_ANOSINVERANO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Krakatoa"
        component={Krakatoa}
        durationInFrames={Math.round(DURACION_KRAKATOA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Tunguska"
        component={Tunguska}
        durationInFrames={Math.round(DURACION_TUNGUSKA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TormentaSolar"
        component={TormentaSolar}
        durationInFrames={Math.round(DURACION_TORMENTASOLAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FuegoGriego"
        component={FuegoGriego}
        durationInFrames={Math.round(DURACION_FUEGOGRIEGO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Anticitera"
        component={Anticitera}
        durationInFrames={Math.round(DURACION_ANTICITERA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EspejoAscensor"
        component={EspejoAscensor}
        durationInFrames={Math.round(DURACION_ESPEJOASCENSOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BotonesCamisa"
        component={BotonesCamisa}
        durationInFrames={Math.round(DURACION_BOTONESCAMISA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TeclasFJ"
        component={TeclasFJ}
        durationInFrames={Math.round(DURACION_TECLASFJ_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="UvaPlasma"
        component={UvaPlasma}
        durationInFrames={Math.round(DURACION_UVAPLASMA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GotaRupert"
        component={GotaRupert}
        durationInFrames={Math.round(DURACION_GOTARUPERT_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SaturnoFlota"
        component={SaturnoFlota}
        durationInFrames={Math.round(DURACION_SATURNOFLOTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LluviaDiamantes"
        component={LluviaDiamantes}
        durationInFrames={Math.round(DURACION_LLUVIADIAMANTES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlatanoRadiactivo"
        component={PlatanoRadiactivo}
        durationInFrames={Math.round(DURACION_PLATANORADIACTIVO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlantasGritan"
        component={PlantasGritan}
        durationInFrames={Math.round(DURACION_PLANTASGRITAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HongoGigante"
        component={HongoGigante}
        durationInFrames={Math.round(DURACION_HONGOGIGANTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Atrapamoscas"
        component={Atrapamoscas}
        durationInFrames={Math.round(DURACION_ATRAPAMOSCAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChocolateBlanco"
        component={ChocolateBlanco}
        durationInFrames={Math.round(DURACION_CHOCOLATEBLANCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VidrioTemplado"
        component={VidrioTemplado}
        durationInFrames={Math.round(DURACION_VIDRIOTEMPLADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HormigaZombi"
        component={HormigaZombi}
        durationInFrames={Math.round(DURACION_HORMIGAZOMBI_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeniqueGolpe"
        component={MeniqueGolpe}
        durationInFrames={Math.round(DURACION_MENIQUEGOLPE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Agujetas"
        component={Agujetas}
        durationInFrames={Math.round(DURACION_AGUJETAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Hoyuelos"
        component={Hoyuelos}
        durationInFrames={Math.round(DURACION_HOYUELOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ojeras"
        component={Ojeras}
        durationInFrames={Math.round(DURACION_OJERAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OlvidarSuenos"
        component={OlvidarSuenos}
        durationInFrames={Math.round(DURACION_OLVIDARSUENOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ParalisisSueno"
        component={ParalisisSueno}
        durationInFrames={Math.round(DURACION_PARALISISSUENO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstornudoSol"
        component={EstornudoSol}
        durationInFrames={Math.round(DURACION_ESTORNUDOSOL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Laganas"
        component={Laganas}
        durationInFrames={Math.round(DURACION_LAGANAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MocoFrio"
        component={MocoFrio}
        durationInFrames={Math.round(DURACION_MOCOFRIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Fiebre"
        component={Fiebre}
        durationInFrames={Math.round(DURACION_FIEBRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MariposasEstomago"
        component={MariposasEstomago}
        durationInFrames={Math.round(DURACION_MARIPOSASESTOMAGO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ModorraComer"
        component={ModorraComer}
        durationInFrames={Math.round(DURACION_MODORRACOMER_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FlamencoPata"
        component={FlamencoPata}
        durationInFrames={Math.round(DURACION_FLAMENCOPATA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PezPayaso"
        component={PezPayaso}
        durationInFrames={Math.round(DURACION_PEZPAYASO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CaballitoMar"
        component={CaballitoMar}
        durationInFrames={Math.round(DURACION_CABALLITOMAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LoroHabla"
        component={LoroHabla}
        durationInFrames={Math.round(DURACION_LOROHABLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GatoBigotes"
        component={GatoBigotes}
        durationInFrames={Math.round(DURACION_GATOBIGOTES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GatoLeche"
        component={GatoLeche}
        durationInFrames={Math.round(DURACION_GATOLECHE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerroPasto"
        component={PerroPasto}
        durationInFrames={Math.round(DURACION_PERROPASTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerroNariz"
        component={PerroNariz}
        durationInFrames={Math.round(DURACION_PERRONARIZ_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HormigaFuerza"
        component={HormigaFuerza}
        durationInFrames={Math.round(DURACION_HORMIGAFUERZA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MielEterna"
        component={MielEterna}
        durationInFrames={Math.round(DURACION_MIELETERNA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BuhoCabeza"
        component={BuhoCabeza}
        durationInFrames={Math.round(DURACION_BUHOCABEZA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CamaleonColor"
        component={CamaleonColor}
        durationInFrames={Math.round(DURACION_CAMALEONCOLOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SerpienteLengua"
        component={SerpienteLengua}
        durationInFrames={Math.round(DURACION_SERPIENTELENGUA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PandaBambu"
        component={PandaBambu}
        durationInFrames={Math.round(DURACION_PANDABAMBU_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="KoalaDuerme"
        component={KoalaDuerme}
        durationInFrames={Math.round(DURACION_KOALADUERME_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstrellaMar"
        component={EstrellaMar}
        durationInFrames={Math.round(DURACION_ESTRELLAMAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LombrizLluvia"
        component={LombrizLluvia}
        durationInFrames={Math.round(DURACION_LOMBRIZLLUVIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DelfinNombre"
        component={DelfinNombre}
        durationInFrames={Math.round(DURACION_DELFINNOMBRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TiburonDientes"
        component={TiburonDientes}
        durationInFrames={Math.round(DURACION_TIBURONDIENTES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MarteRojo"
        component={MarteRojo}
        durationInFrames={Math.round(DURACION_MARTEROJO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OlorEspacio"
        component={OlorEspacio}
        durationInFrames={Math.round(DURACION_OLORESPACIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SolBlanco"
        component={SolBlanco}
        durationInFrames={Math.round(DURACION_SOLBLANCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlutonPlaneta"
        component={PlutonPlaneta}
        durationInFrames={Math.round(DURACION_PLUTONPLANETA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstrellaPolar"
        component={EstrellaPolar}
        durationInFrames={Math.round(DURACION_ESTRELLAPOLAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CometaCola"
        component={CometaCola}
        durationInFrames={Math.round(DURACION_COMETACOLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LunaDia"
        component={LunaDia}
        durationInFrames={Math.round(DURACION_LUNADIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VoyagerDisco"
        component={VoyagerDisco}
        durationInFrames={Math.round(DURACION_VOYAGERDISCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HuellaLuna"
        component={HuellaLuna}
        durationInFrames={Math.round(DURACION_HUELLALUNA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VacaEstomagos"
        component={VacaEstomagos}
        durationInFrames={Math.round(DURACION_VACAESTOMAGOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JupiterMancha"
        component={JupiterMancha}
        durationInFrames={Math.round(DURACION_JUPITERMANCHA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TitanLagos"
        component={TitanLagos}
        durationInFrames={Math.round(DURACION_TITANLAGOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RamsesPasaporte"
        component={RamsesPasaporte}
        durationInFrames={Math.round(DURACION_RAMSESPASAPORTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SemanaSiete"
        component={SemanaSiete}
        durationInFrames={Math.round(DURACION_SEMANASIETE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ZanahoriaNaranja"
        component={ZanahoriaNaranja}
        durationInFrames={Math.round(DURACION_ZANAHORIANARANJA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="KetchupMedicina"
        component={KetchupMedicina}
        durationInFrames={Math.round(DURACION_KETCHUPMEDICINA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MedallaOro"
        component={MedallaOro}
        durationInFrames={Math.round(DURACION_MEDALLAORO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Maraton42"
        component={Maraton42}
        durationInFrames={Math.round(DURACION_MARATON42_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TulipanBurbuja"
        component={TulipanBurbuja}
        durationInFrames={Math.round(DURACION_TULIPANBURBUJA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LapizPlomo"
        component={LapizPlomo}
        durationInFrames={Math.round(DURACION_LAPIZPLOMO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PanTostado"
        component={PanTostado}
        durationInFrames={Math.round(DURACION_PANTOSTADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PalomitasExplotan"
        component={PalomitasExplotan}
        durationInFrames={Math.round(DURACION_PALOMITASEXPLOTAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JabonLimpia"
        component={JabonLimpia}
        durationInFrames={Math.round(DURACION_JABONLIMPIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RocioManana"
        component={RocioManana}
        durationInFrames={Math.round(DURACION_ROCIOMANANA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NeveraEnfria"
        component={NeveraEnfria}
        durationInFrames={Math.round(DURACION_NEVERAENFRIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="UnasManchas"
        component={UnasManchas}
        durationInFrames={Math.round(DURACION_UNASMANCHAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SalHielo"
        component={SalHielo}
        durationInFrames={Math.round(DURACION_SALHIELO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BurbujaColores"
        component={BurbujaColores}
        durationInFrames={Math.round(DURACION_BURBUJACOLORES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AtardecerRojo"
        component={AtardecerRojo}
        durationInFrames={Math.round(DURACION_ATARDECERROJO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NubesBlancas"
        component={NubesBlancas}
        durationInFrames={Math.round(DURACION_NUBESBLANCAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TruenoRuge"
        component={TruenoRuge}
        durationInFrames={Math.round(DURACION_TRUENORUGE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MareasLuna"
        component={MareasLuna}
        durationInFrames={Math.round(DURACION_MAREASLUNA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BrujulaNorte"
        component={BrujulaNorte}
        durationInFrames={Math.round(DURACION_BRUJULANORTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlatanoClon"
        component={PlatanoClon}
        durationInFrames={Math.round(DURACION_PLATANOCLON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BateriaFrio"
        component={BateriaFrio}
        durationInFrames={Math.round(DURACION_BATERIAFRIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BluetoothNombre"
        component={BluetoothNombre}
        durationInFrames={Math.round(DURACION_BLUETOOTHNOMBRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PantallaTactil"
        component={PantallaTactil}
        durationInFrames={Math.round(DURACION_PANTALLATACTIL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CancelacionRuido"
        component={CancelacionRuido}
        durationInFrames={Math.round(DURACION_CANCELACIONRUIDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AvionBlanco"
        component={AvionBlanco}
        durationInFrames={Math.round(DURACION_AVIONBLANCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BiciEquilibrio"
        component={BiciEquilibrio}
        durationInFrames={Math.round(DURACION_BICIEQUILIBRIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LlantaNegra"
        component={LlantaNegra}
        durationInFrames={Math.round(DURACION_LLANTANEGRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArbolAnillos"
        component={ArbolAnillos}
        durationInFrames={Math.round(DURACION_ARBOLANILLOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CactusEspinas"
        component={CactusEspinas}
        durationInFrames={Math.round(DURACION_CACTUSESPINAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FlorCadaver"
        component={FlorCadaver}
        durationInFrames={Math.round(DURACION_FLORCADAVER_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ManiLegumbre"
        component={ManiLegumbre}
        durationInFrames={Math.round(DURACION_MANILEGUMBRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GatoAmasa"
        component={GatoAmasa}
        durationInFrames={Math.round(DURACION_GATOAMASA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerroVueltas"
        component={PerroVueltas}
        durationInFrames={Math.round(DURACION_PERROVUELTAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PanLevadura"
        component={PanLevadura}
        durationInFrames={Math.round(DURACION_PANLEVADURA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PulpoTinta"
        component={PulpoTinta}
        durationInFrames={Math.round(DURACION_PULPOTINTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TeteraSilba"
        component={TeteraSilba}
        durationInFrames={Math.round(DURACION_TETERASILBA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PeloBrazos"
        component={PeloBrazos}
        durationInFrames={Math.round(DURACION_PELOBRAZOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="YemaAmarilla"
        component={YemaAmarilla}
        durationInFrames={Math.round(DURACION_YEMAAMARILLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PiscinaOjos"
        component={PiscinaOjos}
        durationInFrames={Math.round(DURACION_PISCINAOJOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChicleSabor"
        component={ChicleSabor}
        durationInFrames={Math.round(DURACION_CHICLESABOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstriboOido"
        component={EstriboOido}
        durationInFrames={Math.round(DURACION_ESTRIBOOIDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GrasaRespiras"
        component={GrasaRespiras}
        durationInFrames={Math.round(DURACION_GRASARESPIRAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstomagoAcido"
        component={EstomagoAcido}
        durationInFrames={Math.round(DURACION_ESTOMAGOACIDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PolvoPiel"
        component={PolvoPiel}
        durationInFrames={Math.round(DURACION_POLVOPIEL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AcarosCara"
        component={AcarosCara}
        durationInFrames={Math.round(DURACION_ACAROSCARA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BacteriasHumano"
        component={BacteriasHumano}
        durationInFrames={Math.round(DURACION_BACTERIASHUMANO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PiesOlor"
        component={PiesOlor}
        durationInFrames={Math.round(DURACION_PIESOLOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OjoMegapixeles"
        component={OjoMegapixeles}
        durationInFrames={Math.round(DURACION_OJOMEGAPIXELES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SonrisaFalsa"
        component={SonrisaFalsa}
        durationInFrames={Math.round(DURACION_SONRISAFALSA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CerebroDolor"
        component={CerebroDolor}
        durationInFrames={Math.round(DURACION_CEREBRODOLOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CerumenTipos"
        component={CerumenTipos}
        durationInFrames={Math.round(DURACION_CERUMENTIPOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PapilasRenuevan"
        component={PapilasRenuevan}
        durationInFrames={Math.round(DURACION_PAPILASRENUEVAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DientesSensibles"
        component={DientesSensibles}
        durationInFrames={Math.round(DURACION_DIENTESSENSIBLES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MalAltura"
        component={MalAltura}
        durationInFrames={Math.round(DURACION_MALALTURA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CegueraNieve"
        component={CegueraNieve}
        durationInFrames={Math.round(DURACION_CEGUERANIEVE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CalambrePlatano"
        component={CalambrePlatano}
        durationInFrames={Math.round(DURACION_CALAMBREPLATANO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CalvicieLados"
        component={CalvicieLados}
        durationInFrames={Math.round(DURACION_CALVICIELADOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ParpadeoOscuro"
        component={ParpadeoOscuro}
        durationInFrames={Math.round(DURACION_PARPADEOOSCURO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MaseteroFuerte"
        component={MaseteroFuerte}
        durationInFrames={Math.round(DURACION_MASETEROFUERTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MapacheLava"
        component={MapacheLava}
        durationInFrames={Math.round(DURACION_MAPACHELAVA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerroLadea"
        component={PerroLadea}
        durationInFrames={Math.round(DURACION_PERROLADEA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PupilaGato"
        component={PupilaGato}
        durationInFrames={Math.round(DURACION_PUPILAGATO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GatoAgua"
        component={GatoAgua}
        durationInFrames={Math.round(DURACION_GATOAGUA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OsoHiberna"
        component={OsoHiberna}
        durationInFrames={Math.round(DURACION_OSOHIBERNA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PulpoBrazos"
        component={PulpoBrazos}
        durationInFrames={Math.round(DURACION_PULPOBRAZOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TiburonNadar"
        component={TiburonNadar}
        durationInFrames={Math.round(DURACION_TIBURONNADAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BallenaCanto"
        component={BallenaCanto}
        durationInFrames={Math.round(DURACION_BALLENACANTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MurcielagoColgado"
        component={MurcielagoColgado}
        durationInFrames={Math.round(DURACION_MURCIELAGOCOLGADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CaracolNavaja"
        component={CaracolNavaja}
        durationInFrames={Math.round(DURACION_CARACOLNAVAJA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CangrejoLado"
        component={CangrejoLado}
        durationInFrames={Math.round(DURACION_CANGREJOLADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CaballoPie"
        component={CaballoPie}
        durationInFrames={Math.round(DURACION_CABALLOPIE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CerdoBarro"
        component={CerdoBarro}
        durationInFrames={Math.round(DURACION_CERDOBARRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PatoMoja"
        component={PatoMoja}
        durationInFrames={Math.round(DURACION_PATOMOJA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PezDuerme"
        component={PezDuerme}
        durationInFrames={Math.round(DURACION_PEZDUERME_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AnguilaElectrica"
        component={AnguilaElectrica}
        durationInFrames={Math.round(DURACION_ANGUILAELECTRICA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TigreNaranja"
        component={TigreNaranja}
        durationInFrames={Math.round(DURACION_TIGRENARANJA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ZorroNorte"
        component={ZorroNorte}
        durationInFrames={Math.round(DURACION_ZORRONORTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LoboLuna"
        component={LoboLuna}
        durationInFrames={Math.round(DURACION_LOBOLUNA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PiranaMito"
        component={PiranaMito}
        durationInFrames={Math.round(DURACION_PIRANAMITO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EspacioSilencio"
        component={EspacioSilencio}
        durationInFrames={Math.round(DURACION_ESPACIOSILENCIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AstronautaDuerme"
        component={AstronautaDuerme}
        durationInFrames={Math.round(DURACION_ASTRONAUTADUERME_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="UranoLado"
        component={UranoLado}
        durationInFrames={Math.round(DURACION_URANOLADO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LuzSolViaje"
        component={LuzSolViaje}
        durationInFrames={Math.round(DURACION_LUZSOLVIAJE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EratostenesSombra"
        component={EratostenesSombra}
        durationInFrames={Math.round(DURACION_ERATOSTENESSOMBRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CortinaDucha"
        component={CortinaDucha}
        durationInFrames={Math.round(DURACION_CORTINADUCHA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HervirEverest"
        component={HervirEverest}
        durationInFrames={Math.round(DURACION_HERVIREVEREST_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ToqueEstatica"
        component={ToqueEstatica}
        durationInFrames={Math.round(DURACION_TOQUEESTATICA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VelaSoplar"
        component={VelaSoplar}
        durationInFrames={Math.round(DURACION_VELASOPLAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ExtintorCo2"
        component={ExtintorCo2}
        durationInFrames={Math.round(DURACION_EXTINTORCO2_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LecheDesborda"
        component={LecheDesborda}
        durationInFrames={Math.round(DURACION_LECHEDESBORDA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArrozLavar"
        component={ArrozLavar}
        durationInFrames={Math.round(DURACION_ARROZLAVAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AjoAliento"
        component={AjoAliento}
        durationInFrames={Math.round(DURACION_AJOALIENTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PanMoho"
        component={PanMoho}
        durationInFrames={Math.round(DURACION_PANMOHO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="QuesoAzul"
        component={QuesoAzul}
        durationInFrames={Math.round(DURACION_QUESOAZUL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TomateFruta"
        component={TomateFruta}
        durationInFrames={Math.round(DURACION_TOMATEFRUTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WifiMicroondas"
        component={WifiMicroondas}
        durationInFrames={Math.round(DURACION_WIFIMICROONDAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CablesSubmarinos"
        component={CablesSubmarinos}
        durationInFrames={Math.round(DURACION_CABLESSUBMARINOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CaptchaHumano"
        component={CaptchaHumano}
        durationInFrames={Math.round(DURACION_CAPTCHAHUMANO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JupiterEscudo"
        component={JupiterEscudo}
        durationInFrames={Math.round(DURACION_JUPITERESCUDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TenedorEscandalo"
        component={TenedorEscandalo}
        durationInFrames={Math.round(DURACION_TENEDORESCANDALO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CorbataCroatas"
        component={CorbataCroatas}
        durationInFrames={Math.round(DURACION_CORBATACROATAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TaconesHombres"
        component={TaconesHombres}
        durationInFrames={Math.round(DURACION_TACONESHOMBRES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RosaNinos"
        component={RosaNinos}
        durationInFrames={Math.round(DURACION_ROSANINOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SalSalario"
        component={SalSalario}
        durationInFrames={Math.round(DURACION_SALSALARIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ColiseoNaval"
        component={ColiseoNaval}
        durationInFrames={Math.round(DURACION_COLISEONAVAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GladiadoresCebada"
        component={GladiadoresCebada}
        durationInFrames={Math.round(DURACION_GLADIADORESCEBADA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DinosaurioPlumas"
        component={DinosaurioPlumas}
        durationInFrames={Math.round(DURACION_DINOSAURIOPLUMAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TrexBrazos"
        component={TrexBrazos}
        durationInFrames={Math.round(DURACION_TREXBRAZOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DodoExtinto"
        component={DodoExtinto}
        durationInFrames={Math.round(DURACION_DODOEXTINTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PajaritoRechazo"
        component={PajaritoRechazo}
        durationInFrames={Math.round(DURACION_PAJARITORECHAZO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SapoVerrugas"
        component={SapoVerrugas}
        durationInFrames={Math.round(DURACION_SAPOVERRUGAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cuarentena40"
        component={Cuarentena40}
        durationInFrames={Math.round(DURACION_CUARENTENA40_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OkOrigen"
        component={OkOrigen}
        durationInFrames={Math.round(DURACION_OKORIGEN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SandwichConde"
        component={SandwichConde}
        durationInFrames={Math.round(DURACION_SANDWICHCONDE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RelojDerecha"
        component={RelojDerecha}
        durationInFrames={Math.round(DURACION_RELOJDERECHA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PizzaMargarita"
        component={PizzaMargarita}
        durationInFrames={Math.round(DURACION_PIZZAMARGARITA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TitanicInsumergible"
        component={TitanicInsumergible}
        durationInFrames={Math.round(DURACION_TITANICINSUMERGIBLE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CocoSuero"
        component={CocoSuero}
        durationInFrames={Math.round(DURACION_COCOSUERO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NieveBlanca"
        component={NieveBlanca}
        durationInFrames={Math.round(DURACION_NIEVEBLANCA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TornadoNace"
        component={TornadoNace}
        durationInFrames={Math.round(DURACION_TORNADONACE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OjoHuracan"
        component={OjoHuracan}
        durationInFrames={Math.round(DURACION_OJOHURACAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OlasEnergia"
        component={OlasEnergia}
        durationInFrames={Math.round(DURACION_OLASENERGIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MarMuerto"
        component={MarMuerto}
        durationInFrames={Math.round(DURACION_MARMUERTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstalactitasLentas"
        component={EstalactitasLentas}
        durationInFrames={Math.round(DURACION_ESTALACTITASLENTAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DiamanteArde"
        component={DiamanteArde}
        durationInFrames={Math.round(DURACION_DIAMANTEARDE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PetroleoPlancton"
        component={PetroleoPlancton}
        durationInFrames={Math.round(DURACION_PETROLEOPLANCTON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PararrayosAtrae"
        component={PararrayosAtrae}
        durationInFrames={Math.round(DURACION_PARARRAYOSATRAE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MusgoNorte"
        component={MusgoNorte}
        durationInFrames={Math.round(DURACION_MUSGONORTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HongosRed"
        component={HongosRed}
        durationInFrames={Math.round(DURACION_HONGOSRED_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PlantasVerdes"
        component={PlantasVerdes}
        durationInFrames={Math.round(DURACION_PLANTASVERDES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CerebroLados"
        component={CerebroLados}
        durationInFrames={Math.round(DURACION_CEREBROLADOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TeleCerca"
        component={TeleCerca}
        durationInFrames={Math.round(DURACION_TELECERCA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TiburonGota"
        component={TiburonGota}
        durationInFrames={Math.round(DURACION_TIBURONGOTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RayoTemperatura"
        component={RayoTemperatura}
        durationInFrames={Math.round(DURACION_RAYOTEMPERATURA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArenaLoro"
        component={ArenaLoro}
        durationInFrames={Math.round(DURACION_ARENALORO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GotaHamburguesa"
        component={GotaHamburguesa}
        durationInFrames={Math.round(DURACION_GOTAHAMBURGUESA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NucleoTierra"
        component={NucleoTierra}
        durationInFrames={Math.round(DURACION_NUCLEOTIERRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AirbagRapido"
        component={AirbagRapido}
        durationInFrames={Math.round(DURACION_AIRBAGRAPIDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="InodoroAvion"
        component={InodoroAvion}
        durationInFrames={Math.round(DURACION_INODOROAVION_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TrenCurvas"
        component={TrenCurvas}
        durationInFrames={Math.round(DURACION_TRENCURVAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ContrasenaLarga"
        component={ContrasenaLarga}
        durationInFrames={Math.round(DURACION_CONTRASENALARGA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MicroondasPlato"
        component={MicroondasPlato}
        durationInFrames={Math.round(DURACION_MICROONDASPLATO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TurbulenciaAvion"
        component={TurbulenciaAvion}
        durationInFrames={Math.round(DURACION_TURBULENCIAAVION_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ParabrisasRoto"
        component={ParabrisasRoto}
        durationInFrames={Math.round(DURACION_PARABRISASROTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LedBlanco"
        component={LedBlanco}
        durationInFrames={Math.round(DURACION_LEDBLANCO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VeleroViento"
        component={VeleroViento}
        durationInFrames={Math.round(DURACION_VELEROVIENTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CucharaReves"
        component={CucharaReves}
        durationInFrames={Math.round(DURACION_CUCHARAREVES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GloboHelio"
        component={GloboHelio}
        durationInFrames={Math.round(DURACION_GLOBOHELIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PastaRayas"
        component={PastaRayas}
        durationInFrames={Math.round(DURACION_PASTARAYAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RefrescoCongela"
        component={RefrescoCongela}
        durationInFrames={Math.round(DURACION_REFRESCOCONGELA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PuertaGiratoria"
        component={PuertaGiratoria}
        durationInFrames={Math.round(DURACION_PUERTAGIRATORIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MouseOptico"
        component={MouseOptico}
        durationInFrames={Math.round(DURACION_MOUSEOPTICO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PantallaPixeles"
        component={PantallaPixeles}
        durationInFrames={Math.round(DURACION_PANTALLAPIXELES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TintaCara"
        component={TintaCara}
        durationInFrames={Math.round(DURACION_TINTACARA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LlaveAuto"
        component={LlaveAuto}
        durationInFrames={Math.round(DURACION_LLAVEAUTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RadioAmNoche"
        component={RadioAmNoche}
        durationInFrames={Math.round(DURACION_RADIOAMNOCHE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HormigaFila"
        component={HormigaFila}
        durationInFrames={Math.round(DURACION_HORMIGAFILA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PinguinoRodillas"
        component={PinguinoRodillas}
        durationInFrames={Math.round(DURACION_PINGUINORODILLAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CuervoHerramientas"
        component={CuervoHerramientas}
        durationInFrames={Math.round(DURACION_CUERVOHERRAMIENTAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VacaAmiga"
        component={VacaAmiga}
        durationInFrames={Math.round(DURACION_VACAAMIGA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MosquitoZumbido"
        component={MosquitoZumbido}
        durationInFrames={Math.round(DURACION_MOSQUITOZUMBIDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AbejaReina"
        component={AbejaReina}
        durationInFrames={Math.round(DURACION_ABEJAREINA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OrcaDelfin"
        component={OrcaDelfin}
        durationInFrames={Math.round(DURACION_ORCADELFIN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GallinaHuevos"
        component={GallinaHuevos}
        durationInFrames={Math.round(DURACION_GALLINAHUEVOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CanguroBebe"
        component={CanguroBebe}
        durationInFrames={Math.round(DURACION_CANGUROBEBE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MariposaPatas"
        component={MariposaPatas}
        durationInFrames={Math.round(DURACION_MARIPOSAPATAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CucarachaCabeza"
        component={CucarachaCabeza}
        durationInFrames={Math.round(DURACION_CUCARACHACABEZA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SerpienteMandibula"
        component={SerpienteMandibula}
        durationInFrames={Math.round(DURACION_SERPIENTEMANDIBULA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TortugaCaparazon"
        component={TortugaCaparazon}
        durationInFrames={Math.round(DURACION_TORTUGACAPARAZON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ErizoPuas"
        component={ErizoPuas}
        durationInFrames={Math.round(DURACION_ERIZOPUAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BallenaCorazon"
        component={BallenaCorazon}
        durationInFrames={Math.round(DURACION_BALLENACORAZON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MedusaCerebro"
        component={MedusaCerebro}
        durationInFrames={Math.round(DURACION_MEDUSACEREBRO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerroSuena"
        component={PerroSuena}
        durationInFrames={Math.round(DURACION_PERROSUENA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LeonRugido"
        component={LeonRugido}
        durationInFrames={Math.round(DURACION_LEONRUGIDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RataRisa"
        component={RataRisa}
        durationInFrames={Math.round(DURACION_RATARISA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LenguaHuella"
        component={LenguaHuella}
        durationInFrames={Math.round(DURACION_LENGUAHUELLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JirafaLengua"
        component={JirafaLengua}
        durationInFrames={Math.round(DURACION_JIRAFALENGUA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ElefanteOrejas"
        component={ElefanteOrejas}
        durationInFrames={Math.round(DURACION_ELEFANTEOREJAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PulmonCancha"
        component={PulmonCancha}
        durationInFrames={Math.round(DURACION_PULMONCANCHA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LimonBateria"
        component={LimonBateria}
        durationInFrames={Math.round(DURACION_LIMONBATERIA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HieloMarino"
        component={HieloMarino}
        durationInFrames={Math.round(DURACION_HIELOMARINO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LapizHexagonal"
        component={LapizHexagonal}
        durationInFrames={Math.round(DURACION_LAPIZHEXAGONAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MarteFobos"
        component={MarteFobos}
        durationInFrames={Math.round(DURACION_MARTEFOBOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SolSonido"
        component={SolSonido}
        durationInFrames={Math.round(DURACION_SOLSONIDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstrellaDiamante"
        component={EstrellaDiamante}
        durationInFrames={Math.round(DURACION_ESTRELLADIAMANTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArrobaOrigen"
        component={ArrobaOrigen}
        durationInFrames={Math.round(DURACION_ARROBAORIGEN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RayoSube"
        component={RayoSube}
        durationInFrames={Math.round(DURACION_RAYOSUBE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VasosSangre"
        component={VasosSangre}
        durationInFrames={Math.round(DURACION_VASOSSANGRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PeloFuerte"
        component={PeloFuerte}
        durationInFrames={Math.round(DURACION_PELOFUERTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="UnasPies"
        component={UnasPies}
        durationInFrames={Math.round(DURACION_UNASPIES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VampiroComparte"
        component={VampiroComparte}
        durationInFrames={Math.round(DURACION_VAMPIROCOMPARTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CaballoVomito"
        component={CaballoVomito}
        durationInFrames={Math.round(DURACION_CABALLOVOMITO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TiburonElectrico"
        component={TiburonElectrico}
        durationInFrames={Math.round(DURACION_TIBURONELECTRICO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DientesLeche"
        component={DientesLeche}
        durationInFrames={Math.round(DURACION_DIENTESLECHE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CorazonElectrico"
        component={CorazonElectrico}
        durationInFrames={Math.round(DURACION_CORAZONELECTRICO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PielOrgano"
        component={PielOrgano}
        durationInFrames={Math.round(DURACION_PIELORGANO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LagrimasTipos"
        component={LagrimasTipos}
        durationInFrames={Math.round(DURACION_LAGRIMASTIPOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AdnLargo"
        component={AdnLargo}
        durationInFrames={Math.round(DURACION_ADNLARGO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PupilaInteres"
        component={PupilaInteres}
        durationInFrames={Math.round(DURACION_PUPILAINTERES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EstomagoPostre"
        component={EstomagoPostre}
        durationInFrames={Math.round(DURACION_ESTOMAGOPOSTRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RisaContagio"
        component={RisaContagio}
        durationInFrames={Math.round(DURACION_RISACONTAGIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ManosFrias"
        component={ManosFrias}
        durationInFrames={Math.round(DURACION_MANOSFRIAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SentidosMas"
        component={SentidosMas}
        durationInFrames={Math.round(DURACION_SENTIDOSMAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PulpoColor"
        component={PulpoColor}
        durationInFrames={Math.round(DURACION_PULPOCOLOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CalamarGigante"
        component={CalamarGigante}
        durationInFrames={Math.round(DURACION_CALAMARGIGANTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RinoceronteCuerno"
        component={RinoceronteCuerno}
        durationInFrames={Math.round(DURACION_RINOCERONTECUERNO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AguilaVista"
        component={AguilaVista}
        durationInFrames={Math.round(DURACION_AGUILAVISTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HalconPicada"
        component={HalconPicada}
        durationInFrames={Math.round(DURACION_HALCONPICADA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PinguinoPiedra"
        component={PinguinoPiedra}
        durationInFrames={Math.round(DURACION_PINGUINOPIEDRA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TiburonBallena"
        component={TiburonBallena}
        durationInFrames={Math.round(DURACION_TIBURONBALLENA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MorsaColmillos"
        component={MorsaColmillos}
        durationInFrames={Math.round(DURACION_MORSACOLMILLOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MariquitaPuntos"
        component={MariquitaPuntos}
        durationInFrames={Math.round(DURACION_MARIQUITAPUNTOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LibelulaCaza"
        component={LibelulaCaza}
        durationInFrames={Math.round(DURACION_LIBELULACAZA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AranaSeda"
        component={AranaSeda}
        durationInFrames={Math.round(DURACION_ARANASEDA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PolillaLuz"
        component={PolillaLuz}
        durationInFrames={Math.round(DURACION_POLILLALUZ_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GatoMaulla"
        component={GatoMaulla}
        durationInFrames={Math.round(DURACION_GATOMAULLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CabraDesmayo"
        component={CabraDesmayo}
        durationInFrames={Math.round(DURACION_CABRADESMAYO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OvejaLana"
        component={OvejaLana}
        durationInFrames={Math.round(DURACION_OVEJALANA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="JirafaDuerme"
        component={JirafaDuerme}
        durationInFrames={Math.round(DURACION_JIRAFADUERME_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ElefanteDuelo"
        component={ElefanteDuelo}
        durationInFrames={Math.round(DURACION_ELEFANTEDUELO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TortugaJonathan"
        component={TortugaJonathan}
        durationInFrames={Math.round(DURACION_TORTUGAJONATHAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CoralAnimal"
        component={CoralAnimal}
        durationInFrames={Math.round(DURACION_CORALANIMAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EsponjaAnimal"
        component={EsponjaAnimal}
        durationInFrames={Math.round(DURACION_ESPONJAANIMAL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PezVolador"
        component={PezVolador}
        durationInFrames={Math.round(DURACION_PEZVOLADOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerroMiedo"
        component={PerroMiedo}
        durationInFrames={Math.round(DURACION_PERROMIEDO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RatonQueso"
        component={RatonQueso}
        durationInFrames={Math.round(DURACION_RATONQUESO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SirenaManati"
        component={SirenaManati}
        durationInFrames={Math.round(DURACION_SIRENAMANATI_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CiclopeElefante"
        component={CiclopeElefante}
        durationInFrames={Math.round(DURACION_CICLOPEELEFANTE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PirataParche"
        component={PirataParche}
        durationInFrames={Math.round(DURACION_PIRATAPARCHE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LunaSismos"
        component={LunaSismos}
        durationInFrames={Math.round(DURACION_LUNASISMOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SolTamano"
        component={SolTamano}
        durationInFrames={Math.round(DURACION_SOLTAMANO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SaturnoHexagono"
        component={SaturnoHexagono}
        durationInFrames={Math.round(DURACION_SATURNOHEXAGONO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NeptunoVientos"
        component={NeptunoVientos}
        durationInFrames={Math.round(DURACION_NEPTUNOVIENTOS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ViaLactea"
        component={ViaLactea}
        durationInFrames={Math.round(DURACION_VIALACTEA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AndromedaChoque"
        component={AndromedaChoque}
        durationInFrames={Math.round(DURACION_ANDROMEDACHOQUE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AguaOrigen"
        component={AguaOrigen}
        durationInFrames={Math.round(DURACION_AGUAORIGEN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArcoirisLunar"
        component={ArcoirisLunar}
        durationInFrames={Math.round(DURACION_ARCOIRISLUNAR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RayoBola"
        component={RayoBola}
        durationInFrames={Math.round(DURACION_RAYOBOLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NieveRoja"
        component={NieveRoja}
        durationInFrames={Math.round(DURACION_NIEVEROJA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArenaVerde"
        component={ArenaVerde}
        durationInFrames={Math.round(DURACION_ARENAVERDE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TsunamiVelocidad"
        component={TsunamiVelocidad}
        durationInFrames={Math.round(DURACION_TSUNAMIVELOCIDAD_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OlimpoVolcan"
        component={OlimpoVolcan}
        durationInFrames={Math.round(DURACION_OLIMPOVOLCAN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MaunaKea"
        component={MaunaKea}
        durationInFrames={Math.round(DURACION_MAUNAKEA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FosaMarianas"
        component={FosaMarianas}
        durationInFrames={Math.round(DURACION_FOSAMARIANAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FitoplanctonOxigeno"
        component={FitoplanctonOxigeno}
        durationInFrames={Math.round(DURACION_FITOPLANCTONOXIGENO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AntartidaDesierto"
        component={AntartidaDesierto}
        durationInFrames={Math.round(DURACION_ANTARTIDADESIERTO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RioCurvas"
        component={RioCurvas}
        durationInFrames={Math.round(DURACION_RIOCURVAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MicroondasInventor"
        component={MicroondasInventor}
        durationInFrames={Math.round(DURACION_MICROONDASINVENTOR_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PenicilinaMoho"
        component={PenicilinaMoho}
        durationInFrames={Math.round(DURACION_PENICILINAMOHO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EspejoPlata"
        component={EspejoPlata}
        durationInFrames={Math.round(DURACION_ESPEJOPLATA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AvionSustentacion"
        component={AvionSustentacion}
        durationInFrames={Math.round(DURACION_AVIONSUSTENTACION_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PompasColores"
        component={PompasColores}
        durationInFrames={Math.round(DURACION_POMPASCOLORES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RichterEscala"
        component={RichterEscala}
        durationInFrames={Math.round(DURACION_RICHTERESCALA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MedievalBanarse"
        component={MedievalBanarse}
        durationInFrames={Math.round(DURACION_MEDIEVALBANARSE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PiramidesObreros"
        component={PiramidesObreros}
        durationInFrames={Math.round(DURACION_PIRAMIDESOBREROS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Pompeya"
        component={Pompeya}
        durationInFrames={Math.round(DURACION_POMPEYA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Hindenburg"
        component={Hindenburg}
        durationInFrames={Math.round(DURACION_HINDENBURG_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Chernobil"
        component={Chernobil}
        durationInFrames={Math.round(DURACION_CHERNOBIL_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ApoloComputadora"
        component={ApoloComputadora}
        durationInFrames={Math.round(DURACION_APOLOCOMPUTADORA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EnigmaMaquina"
        component={EnigmaMaquina}
        durationInFrames={Math.round(DURACION_ENIGMAMAQUINA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BilleteChina"
        component={BilleteChina}
        durationInFrames={Math.round(DURACION_BILLETECHINA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SangriasMedicas"
        component={SangriasMedicas}
        durationInFrames={Math.round(DURACION_SANGRIASMEDICAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PapaPeru"
        component={PapaPeru}
        durationInFrames={Math.round(DURACION_PAPAPERU_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CafeCabras"
        component={CafeCabras}
        durationInFrames={Math.round(DURACION_CAFECABRAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CebollaDulce"
        component={CebollaDulce}
        durationInFrames={Math.round(DURACION_CEBOLLADULCE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="FrioQuema"
        component={FrioQuema}
        durationInFrames={Math.round(DURACION_FRIOQUEMA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AdolescentesSueno"
        component={AdolescentesSueno}
        durationInFrames={Math.round(DURACION_ADOLESCENTESSUENO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SiestaSueno"
        component={SiestaSueno}
        durationInFrames={Math.round(DURACION_SIESTA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PestanasLargo"
        component={PestanasLargo}
        durationInFrames={Math.round(DURACION_PESTANAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CejasFuncion"
        component={CejasFuncion}
        durationInFrames={Math.round(DURACION_CEJAS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CoxisCola"
        component={CoxisCola}
        durationInFrames={Math.round(DURACION_COXISCOLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DaltonismoX"
        component={DaltonismoX}
        durationInFrames={Math.round(DURACION_DALTONISMO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MuelaJuicio"
        component={MuelaJuicio}
        durationInFrames={Math.round(DURACION_MUELAJUICIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SangreLitros"
        component={SangreLitros}
        durationInFrames={Math.round(DURACION_SANGRELITROS_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ArbolMatusalen"
        component={ArbolMatusalen}
        durationInFrames={Math.round(DURACION_ARBOLVIEJO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AmazonasPulmon"
        component={AmazonasPulmon}
        durationInFrames={Math.round(DURACION_AMAZONASPULMON_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SubmarinoLastre"
        component={SubmarinoLastre}
        durationInFrames={Math.round(DURACION_SUBMARINOLASTRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SpamNombre"
        component={SpamNombre}
        durationInFrames={Math.round(DURACION_SPAMNOMBRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BugPolilla"
        component={BugPolilla}
        durationInFrames={Math.round(DURACION_BUGPOLILLA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TermometroMercurio"
        component={TermometroMercurio}
        durationInFrames={Math.round(DURACION_TERMOMETROMERCURIO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WifiNombre"
        component={WifiNombre}
        durationInFrames={Math.round(DURACION_WIFINOMBRE_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="EmojiOrigen"
        component={EmojiOrigen}
        durationInFrames={Math.round(DURACION_EMOJIORIGEN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HashtagOrigen"
        component={HashtagOrigen}
        durationInFrames={Math.round(DURACION_HASHTAGORIGEN_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="StopOctagono"
        component={StopOctagono}
        durationInFrames={Math.round(DURACION_STOPOCTAGONO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SemaforoColores"
        component={SemaforoColores}
        durationInFrames={Math.round(DURACION_SEMAFOROCOLORES_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="InsertoVioleta"
        component={InsertoVioleta}
        durationInFrames={DURACION_INSERTO_S * 30}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CabezaPerfil"
        component={CabezaPerfilPreview}
        durationInFrames={30}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AuroraMexico"
        component={AuroraMexico}
        durationInFrames={Math.round(DURACION_AURORA_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Catatumbo"
        component={Catatumbo}
        durationInFrames={Math.round(DURACION_CATATUMBO_S * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <ComposicionesRec />
    </>
  );
};
