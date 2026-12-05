import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/fitoplanctonoxigeno/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  arboles: 3.56, // árboles
  selvas: 4.29, // selvas
  final: 5.38, // final
  mitad: 9.60, // mitad
  oceano: 11.64, // océano
  fitoplancton: 13.24, // fitoplancton
  fotosintesis: 18.13, // fotosíntesis
  espacio: 22.51, // espacio
  manchas: 23.16, // manchas
  cadena: 27.27, // cadena
  yp: 29.02, // ¿Y
  prochlorococcus: 31.42, // Prochlorococcus
  millones: 33.82, // millones
  gota: 34.58, // gota
  eso: 35.74, // eso
  fin: 37.60, // FIN
};

const FONDO = "#10242A";
const P: Pieza[] = [
  { e: "🌊", x: 540, y: 1060, s: 300 },
  { e: "🫧", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.arboles], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Arboles: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.arboles, T.mitad], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🌳", x: 330, y: 1080, s: 170, d: T.arboles, mov: "late" },
        { e: "🌴", x: 750, y: 1080, s: 170, d: T.selvas },
      ]}
      bucle={{ d: T.final, hasta: T.mitad, texto: "el ser diminuto del oxígeno: al final" }}
    />
  );
};

export const E1Deloceano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mitad, T.espacio], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mitad, "la mitad del oxígeno"], [T.oceano, "viene del océano"], [T.fitoplancton, "el fitoplancton"], [T.fotosintesis, "hacen fotosíntesis"]]}
      piezas={[
        { e: "50 %", x: 330, y: 1000, s: 101, d: T.mitad, mov: "crece", txt: true, color: C.yellow },
        { e: "🌊", x: 750, y: 1000, s: 135, d: T.oceano, mov: "crece" },
        { e: "🦠", x: 330, y: 1290, s: 135, d: T.fitoplancton, mov: "cae" },
        { e: "☀️", x: 750, y: 1290, s: 135, d: T.fotosintesis, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.fotosintesis, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Desdeelesp: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.espacio, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.espacio, "desde el espacio"], [T.manchas, "manchas verdes"], [T.cadena, "la cadena alimenticia"]]}
      piezas={[
        { e: "🛰️", x: 330, y: 1000, s: 150, d: T.espacio, mov: "izq" },
        { e: "🟢", x: 750, y: 1000, s: 150, d: T.manchas, mov: "der" },
        { e: "🐟", x: 540, y: 1290, s: 150, d: T.cadena, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.cadena, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.cadena, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Prochloroc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el más diminuto?"], [T.prochlorococcus, "Prochlorococcus"], [T.millones, "en una gota"], [T.gota, "en una gota de agua"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🦠", x: 750, y: 1000, s: 135, d: T.prochlorococcus },
        { e: "millones", x: 330, y: 1290, s: 101, d: T.millones, mov: "crece", txt: true, color: C.white },
        { e: "💧", x: 750, y: 1290, s: 135, d: T.gota, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.gota, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.gota+0.8, texto: "🌊 el pulmón azul" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
