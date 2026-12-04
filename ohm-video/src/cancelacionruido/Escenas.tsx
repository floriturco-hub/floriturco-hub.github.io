import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/cancelacionruido/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Cancelación activa de ruido: micrófonos captan el ruido exterior, un procesador genera la onda en antifase y el altavoz la emite junto a la música; las ondas interfieren destructivamente. Funciona mejor con ruidos graves y constantes (motores) que con sonidos agudos y cambiantes como la voz.
export const T = {
  audifonos: 1.67, // audífonos
  apagar: 2.54, // apagar
  rugido: 2.98, // rugido
  tapar: 4.36, // tapar
  final: 5.67, // final
  funcionan: 6.91, // funcionan
  voces: 7.93, // voces
  sonido: 8.80, // sonido
  onda: 9.64, // onda
  presion: 9.89, // presión
  sube: 10.54, // sube
  cancelacion: 12.58, // cancelación
  microfonos: 13.56, // micrófonos
  escuchan: 14.29, // escuchan
  chip: 16.07, // chip
  analiza: 16.47, // analiza
  opuesta: 18.76, // opuesta
  nueva: 20.80, // nueva
  altavoz: 22.25, // altavoz
  reproduce: 22.76, // reproduce
  musica: 24.34, // música
  juntan: 25.71, // juntan
  cancelan: 26.40, // cancelan
  desaparece: 28.36, // desaparece
  yp: 29.38, // ¿Y
  mejor: 30.91, // mejor
  graves: 31.71, // graves
  motor: 33.42, // motor
  cambian: 34.44, // cambian
  agudas: 35.78, // agudas
  eso: 38.18, // eso
  fin: 39.42, // FIN
};

const FONDO = "#1C1A2E";
const P: Pieza[] = [
  { e: "🎧", x: 540, y: 1060, s: 300 },
  { e: "🔇", x: 800, y: 860, s: 120 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.audifonos], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.audifonos, T.sonido], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🎧", x: 340, y: 1060, s: 180, d: T.audifonos },
        { e: "✈️", x: 760, y: 1000, s: 150, d: T.rugido, mov: "der" },
        { e: "🔇", x: 760, y: 1240, s: 120, d: T.apagar+0.6, mov: "late" },
      ]}
      bucle={{ d: T.final, hasta: T.sonido, texto: "por qué no funcionan igual con las voces: al final" }}
    />
  );
};

export const Onda: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sonido, T.cancelacion], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.sonido, "el sonido es una onda de presión"], [T.sube, "que sube y baja"]]}
      piezas={[
        { e: "〰️", x: 540, y: 1080, s: 340, d: T.onda, mov: "der" },
      ]}
      fx={[{ k: "onda", d: T.sube, x: 540, y: 1080, color: C.cyan }]}
    />
  );
};

export const Opuesta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cancelacion, T.altavoz], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cancelacion, "los audífonos con cancelación"], [T.microfonos, "tienen micrófonos que escuchan afuera"], [T.chip, "un chip analiza el ruido"], [T.opuesta, "y crea una onda opuesta"], [T.nueva, "donde el ruido sube, la nueva baja"]]}
      piezas={[
        { e: "🎙️", x: 340, y: 960, s: 120, d: T.microfonos },
        { e: "🧠", x: 740, y: 960, s: 120, d: T.chip, mov: "late" },
        { e: "〰️", x: 540, y: 1180, s: 220, d: T.opuesta, txt: true, color: C.red },
        { e: "〰️", x: 540, y: 1320, s: 220, d: T.nueva, txt: true, color: C.cyan },
      ]}
    />
  );
};

export const Cancela: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.altavoz, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.altavoz, "el altavoz la reproduce"], [T.musica, "junto con tu música"], [T.juntan, "cuando se juntan"], [T.cancelan, "se cancelan entre sí"], [T.desaparece, "y el ruido casi desaparece"]]}
      piezas={[
        { e: "🔊", x: 340, y: 1060, s: 140, d: T.altavoz },
        { e: "🎵", x: 540, y: 960, s: 110, d: T.musica, mov: "flota" },
        { e: "〰️", x: 740, y: 1060, s: 180, d: T.juntan, txt: true, color: C.red },
        { e: "➖", x: 740, y: 1060, s: 160, d: T.cancelan, mov: "crece" },
        { e: "🤫", x: 540, y: 1320, s: 140, d: T.desaparece, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.cancelan, x: 740, y: 1060, color: C.white }]}
    />
  );
};

export const Voces: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y las voces?"], [T.mejor, "funciona mejor con ruidos graves"], [T.motor, "y constantes, como un motor"], [T.cambian, "las voces cambian rápido"], [T.agudas, "son más agudas: se cancelan peor"]]}
      piezas={[
        { e: "🚂", x: 340, y: 1060, s: 160, d: T.motor },
        { e: "✅", x: 340, y: 1280, s: 100, d: T.motor+0.3 },
        { e: "🗣️", x: 740, y: 1060, s: 160, d: T.cambian },
        { e: "⚠️", x: 740, y: 1280, s: 100, d: T.agudas, mov: "late" },
      ]}
      tarjeta={{ d: T.agudas+1.0, texto: "✈️ ideal para aviones y trenes" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
