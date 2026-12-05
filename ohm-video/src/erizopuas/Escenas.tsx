import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/erizopuas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  atacan: 2.94, // atacan
  flechas: 4.73, // flechas
  final: 5.82, // final
  cinco: 10.47, // cinco
  pelos: 12.73, // pelos
  huecos: 13.82, // huecos
  lanza: 16.95, // lanza
  bola: 21.34, // bola
  erizan: 22.91, // erizan
  depredador: 25.02, // depredador
  yp: 30.25, // ¿Y
  puercoespin: 31.78, // puercoespín
  ganchos: 33.60, // ganchos
  clavadas: 36.51, // clavadas
  eso: 38.11, // eso
  fin: 40.07, // FIN
};

const FONDO = "#2A2016";
const P: Pieza[] = [
  { e: "🦔", x: 540, y: 1060, s: 300 },
  { e: "📌", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.atacan], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Flechas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.atacan, T.cinco], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⚔️", x: 330, y: 1080, s: 170, d: T.atacan, mov: "late" },
        { e: "🏹", x: 750, y: 1080, s: 170, d: T.flechas },
      ]}
      bucle={{ d: T.final, hasta: T.cinco, texto: "quién sí deja sus púas: al final" }}
    />
  );
};

export const E1Pelosduros: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cinco, T.lanza], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cinco, "entre 5000 y 7000 púas"], [T.pelos, "son pelos modificados"], [T.huecos, "huecos y duros"]]}
      piezas={[
        { e: "5000-7000", x: 330, y: 1000, s: 112, d: T.cinco, mov: "crece", txt: true, color: C.yellow },
        { e: "🦔", x: 750, y: 1000, s: 150, d: T.pelos, mov: "crece" },
        { e: "🕳️", x: 540, y: 1290, s: 150, d: T.huecos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.huecos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unabola: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.lanza, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.lanza, "no las lanza"], [T.bola, "se hace una bola"], [T.erizan, "las púas se erizan"], [T.depredador, "ningún depredador quiere"]]}
      piezas={[
        { e: "🚫", x: 330, y: 1000, s: 135, d: T.lanza, mov: "sube" },
        { e: "⚽", x: 750, y: 1000, s: 135, d: T.bola, mov: "izq" },
        { e: "📌", x: 330, y: 1290, s: 135, d: T.erizan, mov: "der" },
        { e: "🦊", x: 750, y: 1290, s: 135, d: T.depredador, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.depredador, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.depredador, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elpuercoes: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el que sí las deja?"], [T.puercoespin, "el puercoespín"], [T.ganchos, "tienen ganchos"], [T.clavadas, "y se quedan clavadas"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🦔", x: 750, y: 1000, s: 135, d: T.puercoespin },
        { e: "🪝", x: 330, y: 1290, s: 135, d: T.ganchos, mov: "flota" },
        { e: "📌", x: 750, y: 1290, s: 135, d: T.clavadas, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.clavadas, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.clavadas+0.8, texto: "🦔 bola, no ballesta" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
