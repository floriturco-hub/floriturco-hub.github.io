import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/penicilinamoho/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  vacaciones: 5.16, // vacaciones
  desastre: 7.71, // desastre
  final: 9.02, // final
  fleming: 11.86, // Fleming
  placas: 12.95, // placas
  verde: 16.36, // verde
  muerto: 18.91, // muerto
  penicillium: 20.29, // Penicillium
  antibiotico: 25.27, // antibiótico
  diez: 27.05, // diez
  soldados: 30.29, // soldados
  yp: 31.13, // ¿Y
  poca: 32.73, // poca
  reutilizarla: 35.78, // reutilizarla
  eso: 37.09, // eso
  fin: 39.71, // FIN
};

const FONDO = "#1A2A1E";
const P: Pieza[] = [
  { e: "🍄", x: 540, y: 1060, s: 300 },
  { e: "💊", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.vacaciones], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Vacaciones: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.vacaciones, T.fleming], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏖️", x: 330, y: 1080, s: 170, d: T.vacaciones, mov: "late" },
        { e: "🧫", x: 750, y: 1080, s: 170, d: T.desastre },
      ]}
      bucle={{ d: T.final, hasta: T.fleming, texto: "qué hacían con la orina: al final" }}
    />
  );
};

export const E1Elmoho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.fleming, T.penicillium], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.fleming, "Alexander Fleming"], [T.placas, "placas con bacterias"], [T.verde, "un moho verde"], [T.muerto, "las bacterias habían muerto"]]}
      piezas={[
        { e: "👨‍🔬", x: 330, y: 1000, s: 135, d: T.fleming, mov: "flota" },
        { e: "🧫", x: 750, y: 1000, s: 135, d: T.placas, mov: "crece" },
        { e: "🟢", x: 330, y: 1290, s: 135, d: T.verde, mov: "cae" },
        { e: "💀", x: 750, y: 1290, s: 135, d: T.muerto, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.muerto, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Antibiotic: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.penicillium, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.penicillium, "llamado Penicillium"], [T.antibiotico, "el primer antibiótico"], [T.diez, "más de diez años"], [T.soldados, "miles de soldados"]]}
      piezas={[
        { e: "🍄", x: 330, y: 1000, s: 135, d: T.penicillium, mov: "izq" },
        { e: "💊", x: 750, y: 1000, s: 135, d: T.antibiotico, mov: "der" },
        { e: "10 años", x: 330, y: 1290, s: 101, d: T.diez, mov: "crece", txt: true, color: C.cyan },
        { e: "🪖", x: 750, y: 1290, s: 135, d: T.soldados, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.soldados, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.soldados, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Reciclada: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la orina?"], [T.poca, "tan poca penicilina"], [T.reutilizarla, "para reutilizarla"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🤏", x: 750, y: 1000, s: 150, d: T.poca, mov: "flota" },
        { e: "♻️", x: 540, y: 1290, s: 150, d: T.reutilizarla, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.reutilizarla, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.reutilizarla+0.8, texto: "🍄 el moho que cura" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
