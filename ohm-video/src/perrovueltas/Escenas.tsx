import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/perrovueltas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Dar vueltas antes de echarse se considera una conducta heredada de los cánidos salvajes: revisar el lugar, aplastar vegetación o nieve para hacer un lecho, espantar insectos o serpientes y adoptar la postura enroscada que conserva calor y protege el abdomen.
export const T = {
  perro: 2.33, // perro
  gira: 2.58, // gira
  cama: 4.14, // cama
  echarse: 4.87, // echarse
  final: 5.89, // final
  antepasados: 7.42, // antepasados
  instinto: 9.56, // instinto
  lobo: 10.62, // lobo
  comprueba: 11.93, // comprueba
  molesto: 13.16, // molesto
  revisa: 14.26, // revisa
  nariz: 15.20, // nariz
  acomoda: 15.96, // acomoda
  rosca: 16.80, // rosca
  cola: 17.67, // cola
  guardar: 19.09, // guardar
  enroscado: 20.29, // enroscado
  protege: 21.31, // protege
  panza: 21.75, // panza
  yp: 23.93, // ¿Y
  campo: 25.53, // campo
  aplastaban: 26.69, // aplastaban
  nido: 28.95, // nido
  espantaban: 29.82, // espantaban
  serpientes: 30.98, // serpientes
  eso: 32.66, // eso
  fin: 34.47, // FIN
};

const FONDO = "#1E2618";
const P: Pieza[] = [
  { e: "🐶", x: 540, y: 1060, s: 300 },
  { e: "🌀", x: 800, y: 880, s: 120, mov: "gira" },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.perro], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.perro, T.instinto], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🐕", x: 540, y: 1000, s: 200, d: T.perro, mov: "gira" },
        { e: "🛏️", x: 540, y: 1260, s: 160, d: T.cama },
      ]}
      bucle={{ d: T.final, hasta: T.instinto, texto: "qué hacían sus antepasados con esas vueltas: al final" }}
    />
  );
};

export const Lobo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.instinto, T.acomoda], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.instinto, "es un instinto heredado del lobo"], [T.comprueba, "comprueba que no haya nada molesto"], [T.revisa, "revisa el lugar con la nariz"]]}
      piezas={[
        { e: "🐺", x: 540, y: 960, s: 180, d: T.lobo },
        { e: "🔍", x: 340, y: 1260, s: 120, d: T.comprueba },
        { e: "👃", x: 740, y: 1260, s: 120, d: T.nariz, mov: "late" },
      ]}
    />
  );
};

export const Rosca: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.acomoda, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.acomoda, "se acomoda en forma de rosca"], [T.cola, "con la cola tapando la nariz"], [T.guardar, "para guardar calor"], [T.protege, "y protege la panza, su parte más delicada"]]}
      piezas={[
        { e: "🍩", x: 540, y: 1000, s: 180, d: T.rosca, mov: "gira" },
        { e: "🐕", x: 540, y: 1000, s: 120, d: T.cola },
        { e: "🔥", x: 340, y: 1280, s: 110, d: T.guardar },
        { e: "🛡️", x: 740, y: 1280, s: 120, d: T.protege },
      ]}
    />
  );
};

export const Nido: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y sus antepasados?"], [T.campo, "en el campo, esas vueltas"], [T.aplastaban, "aplastaban el pasto o la nieve"], [T.nido, "para hacer un nido blando"], [T.espantaban, "y espantaban insectos o serpientes"]]}
      piezas={[
        { e: "🌾", x: 340, y: 1040, s: 160, d: T.aplastaban },
        { e: "❄️", x: 540, y: 1040, s: 110, d: T.aplastaban+0.5, mov: "gira" },
        { e: "🪺", x: 760, y: 1040, s: 160, d: T.nido, mov: "crece" },
        { e: "🐍", x: 540, y: 1300, s: 140, d: T.serpientes, mov: "izq" },
      ]}
      fx={[{ k: "destello", d: T.nido, x: 760, y: 1040, color: C.yellow }]}
      tarjeta={{ d: T.serpientes+0.8, texto: "🐺 lo hacían los lobos para dormir seguros" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
