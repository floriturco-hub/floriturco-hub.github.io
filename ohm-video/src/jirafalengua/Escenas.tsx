import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/jirafalengua/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  metro: 3.20, // metro
  morado: 4.73, // morado
  final: 6.54, // final
  doce: 10.98, // doce
  sol: 15.49, // sol
  melanina: 19.86, // melanina
  quemaduras: 21.60, // quemaduras
  prensil: 25.02, // prensil
  enrosca: 26.04, // enrosca
  saliva: 28.29, // saliva
  yp: 30.64, // ¿Y
  acacia: 31.96, // acacia
  espinas: 33.04, // espinas
  envuelve: 34.29, // envuelve
  eso: 36.22, // eso
  fin: 38.26, // FIN
};

const FONDO = "#2A2416";
const P: Pieza[] = [
  { e: "🦒", x: 540, y: 1060, s: 300 },
  { e: "👅", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.metro], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Lenguaoscu: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.metro, T.doce], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "📏", x: 330, y: 1080, s: 170, d: T.metro, mov: "late" },
        { e: "🟣", x: 750, y: 1080, s: 170, d: T.morado },
      ]}
      bucle={{ d: T.final, hasta: T.doce, texto: "la planta con espinas: al final" }}
    />
  );
};

export const E1Protectors: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.doce, T.prensil], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.doce, "comiendo doce horas"], [T.sol, "la lengua al sol"], [T.melanina, "rica en melanina"], [T.quemaduras, "la protege de quemaduras"]]}
      piezas={[
        { e: "12 horas", x: 330, y: 1000, s: 101, d: T.doce, mov: "crece", txt: true, color: C.yellow },
        { e: "☀️", x: 750, y: 1000, s: 135, d: T.sol, mov: "crece" },
        { e: "🖤", x: 330, y: 1290, s: 135, d: T.melanina, mov: "cae" },
        { e: "🔥", x: 750, y: 1290, s: 135, d: T.quemaduras, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.quemaduras, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Unamano: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.prensil, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.prensil, "es prensil"], [T.enrosca, "se enrosca en las ramas"], [T.saliva, "saliva espesa"]]}
      piezas={[
        { e: "✋", x: 330, y: 1000, s: 150, d: T.prensil, mov: "izq" },
        { e: "🌿", x: 750, y: 1000, s: 150, d: T.enrosca, mov: "der" },
        { e: "💧", x: 540, y: 1290, s: 150, d: T.saliva, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.saliva, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.saliva, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Espinas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la planta?"], [T.acacia, "la acacia"], [T.espinas, "llena de espinas"], [T.envuelve, "la saliva las envuelve"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "🌳", x: 750, y: 1000, s: 135, d: T.acacia },
        { e: "🌵", x: 330, y: 1290, s: 135, d: T.espinas, mov: "flota" },
        { e: "🫧", x: 750, y: 1290, s: 135, d: T.envuelve, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.envuelve, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.envuelve+0.8, texto: "🦒 medio metro de lengua" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
