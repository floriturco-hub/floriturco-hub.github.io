import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/orcadelfin/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  asesina: 2.76, // asesina
  cosa: 4.58, // cosa
  final: 5.38, // final
  delfin: 8.26, // delfín
  nueve: 10.76, // nueve
  dientes: 13.53, // dientes
  barbas: 15.49, // barbas
  familias: 17.82, // familias
  hembras: 18.98, // hembras
  dialecto: 21.38, // dialecto
  tiburones: 29.31, // tiburones
  yp: 30.33, // ¿Y
  marineros: 31.27, // marineros
  reves: 37.09, // revés
  eso: 37.89, // eso
  fin: 39.93, // FIN
};

const FONDO = "#101820";
const P: Pieza[] = [
  { e: "🐋", x: 540, y: 1060, s: 300 },
  { e: "🐬", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.asesina], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Ballenaase: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.asesina, T.delfin], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🔪", x: 330, y: 1080, s: 170, d: T.asesina, mov: "late" },
        { e: "🤔", x: 750, y: 1080, s: 170, d: T.cosa },
      ]}
      bucle={{ d: T.final, hasta: T.delfin, texto: "de dónde viene su nombre: al final" }}
    />
  );
};

export const E1Undelfin: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.delfin, T.familias], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.delfin, "el delfín más grande"], [T.nueve, "nueve metros"], [T.dientes, "tiene dientes"], [T.barbas, "no barbas"]]}
      piezas={[
        { e: "🐬", x: 330, y: 1000, s: 135, d: T.delfin, mov: "flota" },
        { e: "9 m", x: 750, y: 1000, s: 101, d: T.nueve, mov: "crece", txt: true, color: C.yellow },
        { e: "🦷", x: 330, y: 1290, s: 135, d: T.dientes, mov: "cae" },
        { e: "🐋", x: 750, y: 1290, s: 135, d: T.barbas, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.barbas, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Familias: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.familias, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.familias, "vive en familias"], [T.hembras, "guiadas por hembras mayores"], [T.dialecto, "con su propio dialecto"], [T.tiburones, "cazan hasta tiburones"]]}
      piezas={[
        { e: "👪", x: 330, y: 1000, s: 135, d: T.familias, mov: "izq" },
        { e: "👵", x: 750, y: 1000, s: 135, d: T.hembras, mov: "der" },
        { e: "🗣️", x: 330, y: 1290, s: 135, d: T.dialecto, mov: "gira" },
        { e: "🦈", x: 750, y: 1290, s: 135, d: T.tiburones, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.tiburones, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.tiburones, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Alreves: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y su nombre?"], [T.marineros, "los marineros"], [T.reves, "y quedó al revés"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "⚓", x: 750, y: 1000, s: 150, d: T.marineros, mov: "flota" },
        { e: "🔄", x: 540, y: 1290, s: 150, d: T.reves, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.reves, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.reves+0.8, texto: "🐬 asesina de ballenas" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
