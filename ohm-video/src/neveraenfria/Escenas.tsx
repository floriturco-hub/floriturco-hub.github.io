import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/neveraenfria/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Refrigerador por compresión de vapor: el refrigerante se evapora en el evaporador a baja presión absorbiendo calor del interior; el compresor lo comprime y en el condensador (rejilla trasera) cede el calor a la cocina. Con la puerta abierta, la cocina se calienta: el calor extraído vuelve a la habitación y el motor añade más.
export const T = {
  fabrica: 2.69, // fabrica
  sacar: 4.62, // sacar
  adentro: 5.53, // adentro
  final: 6.62, // final
  puedes: 7.71, // puedes
  cocina: 8.54, // cocina
  abierta: 9.38, // abierta
  tubos: 10.62, // tubos
  circula: 11.05, // circula
  especial: 11.93, // especial
  bajas: 13.89, // bajas
  dentro: 14.74, // Dentro
  evapora: 16.44, // evapora
  absorbe: 18.25, // absorbe
  sudor: 20.29, // sudor
  secarse: 21.16, // secarse
  luego: 22.00, // Luego
  compresor: 22.66, // compresor
  rejilla: 24.95, // rejilla
  suelta: 26.18, // suelta
  vuelve: 27.67, // vuelve
  tibia: 30.40, // tibia
  yp: 31.23, // ¿Y
  saca: 33.31, // saca
  misma: 34.18, // misma
  motor: 35.20, // motor
  calienta: 37.45, // calienta
  eso: 38.40, // eso
  fin: 39.71, // FIN
};

const FONDO = "#14202E";
const P: Pieza[] = [
  { e: "🧊", x: 540, y: 1060, s: 300 },
  { e: "❓", x: 800, y: 860, s: 110 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.fabrica], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.fabrica, T.tubos], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧊", x: 360, y: 1080, s: 200, d: T.fabrica },
        { e: "❄️", x: 360, y: 860, s: 100, d: T.fabrica+0.3, mov: "gira" },
        { e: "🔥", x: 760, y: 1080, s: 150, d: T.sacar, mov: "der" },
      ]}
      bucle={{ d: T.final, hasta: T.tubos, texto: "si puedes enfriar la cocina con la puerta abierta: al final" }}
    />
  );
};

export const Tubos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tubos, T.dentro], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tubos, "por unos tubos circula"], [T.especial, "un líquido especial"], [T.bajas, "que hierve a temperaturas muy bajas"]]}
      piezas={[
        { e: "〰️", x: 540, y: 950, s: 200, d: T.tubos },
        { e: "💧", x: 540, y: 1150, s: 130, d: T.especial, mov: "der" },
        { e: "🌡️", x: 360, y: 1340, s: 110, d: T.bajas },
        { e: "♨️", x: 720, y: 1340, s: 110, d: T.bajas+0.3, mov: "sube" },
      ]}
    />
  );
};

export const Evapora: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dentro, T.luego], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.dentro, "dentro de la nevera, se evapora"], [T.absorbe, "y absorbe el calor de la comida"], [T.sudor, "como el sudor"], [T.secarse, "que te enfría al secarse"]]}
      piezas={[
        { e: "💨", x: 540, y: 950, s: 130, d: T.evapora, mov: "sube" },
        { e: "🍗", x: 360, y: 1160, s: 130, d: T.absorbe },
        { e: "🔥", x: 720, y: 1160, s: 110, d: T.absorbe+0.3, mov: "izq" },
        { e: "😅", x: 540, y: 1350, s: 130, d: T.sudor, mov: "late" },
      ]}
      fx={[{ k: "onda", d: T.absorbe, x: 540, y: 1160, color: C.cyan }]}
    />
  );
};

export const Compresor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.luego, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.compresor, "un compresor lo aprieta"], [T.rejilla, "lo manda a la rejilla de atrás"], [T.suelta, "ahí suelta el calor"], [T.tibia, "por eso atrás está tibia"]]}
      piezas={[
        { e: "⚙️", x: 340, y: 1000, s: 150, d: T.compresor, mov: "gira" },
        { e: "🔲", x: 740, y: 1000, s: 150, d: T.rejilla },
        { e: "♨️", x: 740, y: 1220, s: 130, d: T.suelta, mov: "sube" },
        { e: "🤚", x: 540, y: 1360, s: 110, d: T.tibia },
      ]}
      fx={[{ k: "destello", d: T.suelta, x: 740, y: 1220, color: C.orange }]}
    />
  );
};

export const Puerta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y con la puerta abierta?"], [T.saca, "el calor que saca"], [T.misma, "vuelve a la misma cocina"], [T.motor, "y el motor añade más"], [T.calienta, "la cocina se calienta"]]}
      piezas={[
        { e: "🚪", x: 340, y: 1060, s: 180, d: T.yp },
        { e: "🔁", x: 740, y: 1000, s: 120, d: T.misma, mov: "gira" },
        { e: "⚙️", x: 740, y: 1200, s: 110, d: T.motor, mov: "gira" },
        { e: "🌡️", x: 540, y: 1340, s: 120, d: T.calienta, mov: "sube" },
      ]}
      fx={[{ k: "particulas", d: T.calienta, x: 540, y: 1340, color: C.red }]}
      tarjeta={{ d: T.calienta+0.6, texto: "🔥 abrirla calienta la cocina" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
