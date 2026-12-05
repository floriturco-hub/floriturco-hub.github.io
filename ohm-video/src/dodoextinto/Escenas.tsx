import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/dodoextinto/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  sinonimo: 3.09, // sinónimo
  existe: 5.24, // existe
  final: 6.29, // final
  mauricio: 10.47, // Mauricio
  depredador: 12.95, // depredador
  diez: 14.40, // diez
  marineros: 17.96, // marineros
  temer: 22.69, // temer
  ratas: 25.38, // ratas
  huevos: 29.38, // huevos
  yp: 32.87, // ¿Y
  paloma: 34.26, // paloma
  nicobar: 35.56, // Nicobar
  eso: 36.62, // eso
  fin: 38.91, // FIN
};

const FONDO = "#1E2620";
const P: Pieza[] = [
  { e: "🦤", x: 540, y: 1060, s: 300 },
  { e: "🏝️", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.sinonimo], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Torpe: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sinonimo, T.mauricio], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📖", x: 330, y: 1080, s: 170, d: T.sinonimo, mov: "late" },
        { e: "👻", x: 750, y: 1080, s: 170, d: T.existe },
      ]}
      bucle={{ d: T.final, hasta: T.mauricio, texto: "su pariente vivo: al final" }}
    />
  );
};

export const E1Islamauric: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mauricio, T.marineros], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mauricio, "vivía en la isla Mauricio"], [T.depredador, "sin ningún depredador"], [T.diez, "pesaba unos 10 kilos"]]}
      piezas={[
        { e: "🏝️", x: 330, y: 1000, s: 150, d: T.mauricio, mov: "flota" },
        { e: "🚫", x: 750, y: 1000, s: 150, d: T.depredador, mov: "crece" },
        { e: "10 kg", x: 540, y: 1290, s: 112, d: T.diez, mov: "crece", txt: true, color: C.yellow },
      ]}
      fx={[{ k: "destello", d: T.diez, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Nohuia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.marineros, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.marineros, "llegaron los marineros"], [T.temer, "nunca había tenido que temer"], [T.ratas, "ratas, cerdos y monos"], [T.huevos, "se comían sus huevos"]]}
      piezas={[
        { e: "⛵", x: 330, y: 1000, s: 135, d: T.marineros, mov: "sube" },
        { e: "😌", x: 750, y: 1000, s: 135, d: T.temer, mov: "izq" },
        { e: "🐀", x: 330, y: 1290, s: 135, d: T.ratas, mov: "der" },
        { e: "🥚", x: 750, y: 1290, s: 135, d: T.huevos, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.huevos, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.huevos, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unapaloma: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y su pariente?"], [T.paloma, "es una paloma"], [T.nicobar, "la paloma de Nicobar"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🕊️", x: 750, y: 1000, s: 150, d: T.paloma },
        { e: "🌈", x: 540, y: 1290, s: 150, d: T.nicobar, mov: "flota" },
      ]}
      fx={[{ k: "destello", d: T.nicobar, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.nicobar+0.8, texto: "🦤 no era tonto: era confiado" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
