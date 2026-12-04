import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/piscinaojos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// La irritación ocular en piscinas se debe sobre todo a las cloraminas, que se forman cuando el cloro reacciona con sudor, orina, cremas y piel (compuestos nitrogenados). El agua dulce, hipotónica respecto a las lágrimas, altera la película lagrimal. El fuerte "olor a cloro" proviene de las cloraminas (CDC).
export const T = {
  sales: 2.18, // Sales
  rojos: 3.35, // rojos
  culpas: 3.93, // culpas
  final: 5.31, // final
  significa: 6.04, // significa
  cloro: 8.44, // cloro
  mata: 8.80, // mata
  microbios: 9.16, // microbios
  reacciona: 10.33, // reacciona
  sudor: 12.18, // sudor
  cremas: 12.91, // cremas
  orina: 14.33, // orina
  mezcla: 15.42, // mezcla
  cloraminas: 16.29, // cloraminas
  irritan: 17.16, // irritan
  nariz: 18.33, // nariz
  ademas: 18.98, // Además
  salada: 20.36, // salada
  pelicula: 22.11, // película
  protege: 22.62, // protege
  yp: 23.78, // ¿Y
  cuidada: 25.45, // cuidada
  huele: 26.36, // huele
  viene: 27.75, // viene
  suciedad: 30.00, // suciedad
  eso: 31.34, // eso
  fin: 33.24, // FIN
};

const FONDO = "#12283A";
const P: Pieza[] = [
  { e: "🏊", x: 540, y: 1060, s: 300 },
  { e: "👁️", x: 800, y: 880, s: 120, mov: "late" },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.sales], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.sales, T.cloro], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏊", x: 340, y: 1060, s: 180, d: T.sales },
        { e: "😣", x: 740, y: 1000, s: 160, d: T.rojos, mov: "late" },
        { e: "🧴", x: 740, y: 1260, s: 120, d: T.culpas },
      ]}
      bucle={{ d: T.final, hasta: T.cloro, texto: "qué significa ese olor fuerte a piscina: al final" }}
    />
  );
};

export const Mezcla: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cloro, T.mezcla], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.cloro, "el cloro mata microbios"], [T.reacciona, "pero reacciona con lo que llevamos encima"], [T.sudor, "sudor, cremas"], [T.orina, "piel muerta y orina"]]}
      piezas={[
        { e: "🦠", x: 540, y: 960, s: 130, d: T.microbios },
        { e: "❌", x: 540, y: 960, s: 150, d: T.mata+0.6 },
        { e: "💦", x: 300, y: 1240, s: 110, d: T.sudor },
        { e: "🧴", x: 540, y: 1240, s: 110, d: T.cremas },
        { e: "🚽", x: 780, y: 1240, s: 110, d: T.orina, mov: "late" },
      ]}
    />
  );
};

export const Cloraminas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.mezcla, T.ademas], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.mezcla, "de esa mezcla salen"], [T.cloraminas, "las cloraminas"], [T.irritan, "que irritan los ojos"], [T.nariz, "y la nariz"]]}
      piezas={[
        { e: "🧪", x: 540, y: 980, s: 170, d: T.cloraminas, mov: "crece" },
        { e: "👁️", x: 340, y: 1260, s: 130, d: T.irritan },
        { e: "👃", x: 740, y: 1260, s: 130, d: T.nariz },
      ]}
      fx={[{ k: "destello", d: T.cloraminas, x: 540, y: 980, color: C.orange }]}
    />
  );
};

export const Lagrimas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.ademas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.ademas, "además, el agua es menos salada"], [T.salada, "que tus lágrimas"], [T.pelicula, "y altera la película que protege el ojo"]]}
      piezas={[
        { e: "💧", x: 340, y: 1060, s: 150, d: T.salada },
        { e: "😢", x: 740, y: 1060, s: 150, d: T.salada+0.5 },
        { e: "🛡️", x: 540, y: 1300, s: 130, d: T.protege, mov: "late" },
      ]}
    />
  );
};

export const Olor: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y el olor?"], [T.cuidada, "una piscina bien cuidada"], [T.huele, "casi no huele"], [T.viene, "ese olor viene de las cloraminas"], [T.suciedad, "o sea, de mucha suciedad"]]}
      piezas={[
        { e: "🏊", x: 340, y: 1060, s: 160, d: T.cuidada },
        { e: "👃", x: 740, y: 1000, s: 130, d: T.huele },
        { e: "🤢", x: 740, y: 1240, s: 150, d: T.suciedad, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.suciedad, x: 740, y: 1240, color: C.purpleLight }]}
      tarjeta={{ d: T.suciedad+0.8, texto: "🚿 dúchate antes de entrar" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
