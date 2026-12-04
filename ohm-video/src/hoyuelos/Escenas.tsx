import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/hoyuelos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Hoyuelos: suelen deberse al cigomático mayor bífido; la piel entre los dos haces se hunde al sonreír. Herencia no aclarada; en bebés, por la grasa de las mejillas.
export const T = {
  algunas: 1.75, // algunas
  marcan: 3.56, // marcan
  final: 5.89, // final
  cree: 8.65, // cree
  musculo: 10.35, // músculo
  comisura: 13.24, // comisura
  divide: 16.95, // divide
  hunde: 20.84, // hunde
  durante: 22.55, // durante
  gen: 24.84, // gen
  claro: 25.89, // claro
  yp: 28.95, // ¿Y
  grasa: 31.16, // grasa
  desaparecen: 33.82, // desaparecen
  eso: 34.95, // eso
  fin: 36.36, // FIN
};

const FONDO = "#2A1A26";
const P: Pieza[] = [
  { e: "😊", x: 540, y: 1060, s: 340 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.algunas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.algunas, T.cree], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🙂", x: 540, y: 1060, s: 300, d: T.algunas, h: T.marcan },
        { e: "😁", x: 540, y: 1060, s: 300, d: T.marcan },
        { e: "⚫", x: 470, y: 1110, s: 40, d: T.marcan+0.3 },
        { e: "⚫", x: 610, y: 1110, s: 40, d: T.marcan+0.3 },
      ]}
      fx={[{ k: "destello", d: T.marcan+0.3, x: 470, y: 1110, color: C.yellow, r: 80 }, { k: "destello", d: T.marcan+0.3, x: 610, y: 1110, color: C.yellow, r: 80 }]}
      bucle={{ d: T.final, hasta: T.cree, texto: "por qué algunos bebés los pierden: al final" }}
    />
  );
};

export const Musculo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cree, T.durante], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cree, "un músculo de la cara"], [T.musculo+1.2, "el cigomático mayor"], [T.comisura, "tira de la comisura al sonreír"], [T.divide, "a veces se divide en dos"], [T.hunde, "la piel del medio se hunde"]]}
      piezas={[
        { e: "😐", x: 540, y: 1060, s: 320, d: T.cree, h: T.comisura },
        { e: "😄", x: 540, y: 1060, s: 320, d: T.comisura },
        { e: "↗️", x: 720, y: 900, s: 100, d: T.comisura, h: T.divide, mov: "flota" },
        { e: "✂️", x: 760, y: 1100, s: 110, d: T.divide, h: T.hunde, mov: "late" },
        { e: "🕳️", x: 660, y: 1140, s: 90, d: T.hunde, mov: "crece" },
      ]}
      fx={[{ k: "onda", d: T.divide, x: 760, y: 1100, color: C.red }, { k: "destello", d: T.hunde, x: 660, y: 1140, color: C.yellow }]}
    />
  );
};

export const Gen: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.durante, T.yp], [1, 1.05])}
      fondo={FONDO}
      golpe={T.claro}
      titulos={[[T.durante, "¿un solo gen?"], [T.claro, "no está claro"], [T.claro+0.6, "hijos con hoyuelos de padres sin ellos"]]}
      piezas={[
        { e: "🧬", x: 540, y: 1040, s: 260, d: T.durante, mov: "gira" },
        { e: "❓", x: 800, y: 880, s: 140, d: T.claro, mov: "late" },
        { e: "👨", x: 320, y: 1300, s: 110, d: T.claro+0.6 },
        { e: "👩", x: 460, y: 1300, s: 110, d: T.claro+0.6 },
        { e: "👶", x: 700, y: 1300, s: 110, d: T.claro+1.2, mov: "sube" },
      ]}
      fx={[{ k: "onda", d: T.claro, x: 540, y: 1040, color: C.purple }]}
    />
  );
};

export const Bebes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y los bebés?"], [T.grasa, "hoyuelos por la grasa de las mejillas"], [T.desaparecen, "al crecer, desaparecen"]]}
      piezas={[
        { e: "👶", x: 540, y: 1040, s: 300, d: T.yp, h: T.desaparecen, mov: "late" },
        { e: "🧒", x: 540, y: 1040, s: 300, d: T.desaparecen, mov: "crece" },
      ]}
      fx={[{ k: "particulas", d: T.grasa, x: 540, y: 1040, color: C.yellow }, { k: "destello", d: T.desaparecen, x: 540, y: 1040, color: C.cyan }]}
      tarjeta={{ d: T.desaparecen+0.8, texto: "👶 grasa de bebé = hoyuelos temporales" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
