import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/mapachelava/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  frota: 3.49, // frota
  sumerge: 4.14, // sumerge
  final: 6.54, // final
  limpiando: 10.69, // limpiando
  patas: 11.78, // patas
  miles: 13.53, // miles
  dedos: 15.86, // dedos
  mojarse: 17.02, // mojarse
  sensible: 19.24, // sensible
  textura: 21.67, // textura
  limpia: 24.87, // limpia
  yp: 26.93, // ¿Y
  lotor: 28.95, // lotor
  lava: 31.93, // lava
  eso: 32.84, // eso
  fin: 34.76, // FIN
};

const FONDO = "#1E2420";
const P: Pieza[] = [
  { e: "🦝", x: 540, y: 1060, s: 300 },
  { e: "💧", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.frota], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Losumerge: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.frota, T.limpiando], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🤲", x: 330, y: 1080, s: 170, d: T.frota, mov: "late" },
        { e: "💧", x: 750, y: 1080, s: 170, d: T.sumerge },
      ]}
      bucle={{ d: T.final, hasta: T.limpiando, texto: "lo dice su nombre: al final" }}
    />
  );
};

export const E1Nolimpia: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.limpiando, T.mojarse], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.limpiando, "no lo está limpiando"], [T.patas, "sus patas delanteras"], [T.miles, "miles de terminaciones nerviosas"], [T.dedos, "casi como dedos humanos"]]}
      piezas={[
        { e: "🧼", x: 330, y: 1000, s: 135, d: T.limpiando, mov: "flota" },
        { e: "🐾", x: 750, y: 1000, s: 135, d: T.patas, mov: "crece" },
        { e: "miles", x: 330, y: 1290, s: 101, d: T.miles, mov: "crece", txt: true, color: C.yellow },
        { e: "✋", x: 750, y: 1290, s: 135, d: T.dedos, mov: "sube" },
      ]}
      fx={[{ k: "destello", d: T.dedos, x: 750, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Sientemejo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mojarse, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mojarse, "al mojarse"], [T.sensible, "la piel es más sensible"], [T.textura, "siente la textura"], [T.limpia, "lo hace con comida limpia"]]}
      piezas={[
        { e: "💧", x: 330, y: 1000, s: 135, d: T.mojarse, mov: "izq" },
        { e: "🖐️", x: 750, y: 1000, s: 135, d: T.sensible, mov: "der" },
        { e: "🔍", x: 330, y: 1290, s: 135, d: T.textura, mov: "gira" },
        { e: "🍎", x: 750, y: 1290, s: 135, d: T.limpia, mov: "late" },
      ]}
      fx={[{ k: "destello", d: T.limpia, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.limpia, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elquelava: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y su nombre?"], [T.lotor, "se llama Procyon lotor"], [T.lava, "significa «el que lava»"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "📜", x: 750, y: 1000, s: 150, d: T.lotor, mov: "flota" },
        { e: "🦝", x: 540, y: 1290, s: 150, d: T.lava, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.lava, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.lava+0.8, texto: "🦝 no lava: toca" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
