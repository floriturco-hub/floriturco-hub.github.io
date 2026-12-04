import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lombrizlluvia/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Lombrices y lluvia: no salen por ahogarse (sobreviven días sumergidas); respiran por la piel húmeda y aprovechan para migrar; la vibración de la lluvia imita a los topos. "Worm grunting/charming": hacer vibrar una estaca las saca.
export const T = {
  aguacero: 2.18, // aguacero
  lombrices: 3.02, // lombrices
  final: 5.67, // final
  creia: 9.67, // creía
  aguantan: 11.71, // aguantan
  respiran: 14.11, // respiran
  secan: 15.42, // secan
  viajar: 18.40, // viajar
  golpeteo: 21.53, // golpeteo
  topo: 24.58, // topo
  arriba: 27.38, // arriba
  yp: 28.07, // ¿Y
  estaca: 29.53, // estaca
  vibre: 30.84, // vibre
  viene: 33.02, // viene
  eso: 34.11, // eso
  fin: 35.49, // FIN
};

const FONDO = "#2A2018";
const P: Pieza[] = [
  { e: "🪱", x: 540, y: 1100, s: 300 },
  { e: "🌧️", x: 540, y: 860, s: 180 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.aguacero], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.aguacero, T.creia], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌧️", x: 540, y: 900, s: 200, d: T.aguacero, mov: "cae" },
        { e: "🪱", x: 320, y: 1260, s: 100, d: T.lombrices, mov: "sube" },
        { e: "🪱", x: 540, y: 1300, s: 100, d: T.lombrices+0.2, mov: "sube" },
        { e: "🪱", x: 760, y: 1260, s: 100, d: T.lombrices+0.4, mov: "sube" },
      ]}
      fx={[{ k: "particulas", d: T.aguacero, x: 540, y: 900, color: C.cyan }]}
      bucle={{ d: T.final, hasta: T.creia, texto: "cómo algunos las sacan sin una gota de agua: al final" }}
    />
  );
};

export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.creia, T.respiran], [1, 1.05])}
      fondo={FONDO}
      golpe={T.aguantan}
      titulos={[[T.creia, "¿salen para no ahogarse?"], [T.aguantan, "falso: aguantan días bajo el agua"]]}
      piezas={[
        { e: "🌊", x: 540, y: 1060, s: 220, d: T.creia, mov: "flota" },
        { e: "🪱", x: 540, y: 1060, s: 120, d: T.creia+0.4 },
        { e: "❌", x: 820, y: 900, s: 140, d: T.aguantan },
      ]}
      fx={[{ k: "onda", d: T.aguantan, x: 820, y: 900, color: C.red }]}
    />
  );
};

export const Piel: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.respiran, T.golpeteo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.respiran, "respiran por la piel"], [T.secan, "y se secan fácilmente"], [T.viajar, "la lluvia les permite viajar sin secarse"]]}
      piezas={[
        { e: "🪱", x: 540, y: 1000, s: 220, d: T.respiran, mov: "late" },
        { e: "☀️", x: 820, y: 880, s: 120, d: T.secan, h: T.viajar, mov: "gira" },
        { e: "💧", x: 300, y: 1240, s: 110, d: T.viajar, mov: "cae" },
        { e: "➡️", x: 640, y: 1250, s: 120, d: T.viajar+0.4, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.viajar, x: 300, y: 1240, color: C.cyan }]}
    />
  );
};

export const Topo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.golpeteo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.golpeteo, "el golpeteo de las gotas en el suelo"], [T.topo, "se parece a un topo excavando"], [T.arriba, "y huyen hacia arriba"]]}
      piezas={[
        { e: "💧", x: 360, y: 980, s: 100, d: T.golpeteo, mov: "cae" },
        { e: "💧", x: 540, y: 980, s: 100, d: T.golpeteo+0.3, mov: "cae" },
        { e: "💧", x: 720, y: 980, s: 100, d: T.golpeteo+0.6, mov: "cae" },
        { e: "🐀", x: 540, y: 1280, s: 150, d: T.topo, mov: "late" },
        { e: "⬆️", x: 820, y: 1120, s: 120, d: T.arriba, mov: "sube" },
      ]}
      fx={[{ k: "onda", d: T.golpeteo+0.8, x: 540, y: 1120, color: C.orange }]}
    />
  );
};

export const Estaca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y sin agua?"], [T.estaca, "clavan una estaca y la frotan"], [T.vibre, "para que vibre"], [T.viene, "salen creyendo que viene un topo"]]}
      piezas={[
        { e: "🪵", x: 540, y: 1040, s: 220, d: T.estaca, mov: "cae" },
        { e: "🪱", x: 320, y: 1280, s: 100, d: T.viene, mov: "sube" },
        { e: "🪱", x: 760, y: 1280, s: 100, d: T.viene+0.3, mov: "sube" },
      ]}
      fx={[{ k: "onda", d: T.vibre, x: 540, y: 1040, color: C.purpleLight }, { k: "onda", d: T.vibre+0.4, x: 540, y: 1040, color: C.purpleLight }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
