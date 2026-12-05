import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/unaspies/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  semana: 3.56, // semana
  aguantan: 5.02, // aguantan
  final: 6.84, // final
  milimetros: 11.93, // milímetros
  apenas: 13.96, // apenas
  sangre: 16.36, // sangre
  riego: 19.78, // riego
  golpe: 22.62, // golpe
  nace: 24.95, // nace
  zapato: 28.62, // zapato
  verano: 30.76, // verano
  yp: 31.49, // ¿Y
  medio: 33.16, // medio
  dominante: 33.96, // dominante
  eso: 34.91, // eso
  fin: 37.24, // FIN
};

const FONDO = "#2A2018";
const P: Pieza[] = [
  { e: "🦶", x: 540, y: 1060, s: 300 },
  { e: "💅", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.semana], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Adestiempo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.semana, T.milimetros], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📅", x: 330, y: 1080, s: 170, d: T.semana, mov: "late" },
        { e: "⏳", x: 750, y: 1080, s: 170, d: T.aguantan },
      ]}
      bucle={{ d: T.final, hasta: T.milimetros, texto: "qué uña crece más rápido: al final" }}
    />
  );
};

export const E1Trescontra: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.milimetros, T.golpe], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.milimetros, "tres milímetros al mes"], [T.apenas, "apenas uno"], [T.sangre, "la razón es la sangre"], [T.riego, "reciben más riego"]]}
      piezas={[
        { e: "3 mm", x: 330, y: 1000, s: 101, d: T.milimetros, mov: "crece", txt: true, color: C.yellow },
        { e: "1 mm", x: 750, y: 1000, s: 101, d: T.apenas, mov: "crece", txt: true, color: C.yellow },
        { e: "🩸", x: 330, y: 1290, s: 135, d: T.sangre, mov: "cae" },
        { e: "💧", x: 750, y: 1290, s: 135, d: T.riego, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.riego, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Golpesyroc: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.golpe, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.golpe, "cada golpe y cada roce"], [T.nace, "donde nace la uña"], [T.zapato, "dentro del zapato"], [T.verano, "más en verano"]]}
      piezas={[
        { e: "👊", x: 330, y: 1000, s: 135, d: T.golpe, mov: "izq" },
        { e: "🌱", x: 750, y: 1000, s: 135, d: T.nace, mov: "der" },
        { e: "👟", x: 330, y: 1290, s: 135, d: T.zapato, mov: "gira" },
        { e: "☀️", x: 750, y: 1290, s: 135, d: T.verano, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.verano, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.verano, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Lacampeona: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la más rápida?"], [T.medio, "el dedo medio"], [T.dominante, "tu mano dominante"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🖕", x: 750, y: 1000, s: 150, d: T.medio, mov: "flota" },
        { e: "✍️", x: 540, y: 1290, s: 150, d: T.dominante, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.dominante, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.dominante+0.8, texto: "🦶 uñas en cámara lenta" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
