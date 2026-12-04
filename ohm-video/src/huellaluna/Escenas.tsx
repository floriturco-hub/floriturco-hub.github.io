import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/huellaluna/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Huellas del Apolo: sin viento ni lluvia, el regolito de granos angulosos conserva la forma; solo lo erosionan micrometeoritos y viento solar (millones de años). Dejaron banderas, pelotas de golf (Apolo 14), la foto familiar de Charlie Duke, retrorreflectores láser y ~96 bolsas de desechos.
export const T = {
  dejaron: 2.40, // dejaron
  cincuenta: 5.20, // cincuenta
  final: 7.24, // final
  viento: 10.29, // viento
  lluvia: 10.98, // lluvia
  aire: 11.82, // aire
  polvo: 13.67, // polvo
  afilados: 16.95, // afilados
  traban: 17.67, // traban
  arena: 21.02, // arena
  millones: 22.76, // millones
  yp: 24.29, // ¿Y
  banderas: 25.67, // banderas
  golf: 26.98, // golf
  foto: 27.71, // foto
  espejos: 28.76, // espejos
  laser: 31.67, // láser
  bolsas: 33.02, // bolsas
  eso: 34.95, // eso
  fin: 36.51, // FIN
};

const FONDO = "#1A1A22";
const P: Pieza[] = [
  { e: "👣", x: 540, y: 1060, s: 300 },
  { e: "🌕", x: 820, y: 880, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.dejaron], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.dejaron, T.viento], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🧑‍🚀", x: 340, y: 1040, s: 200, d: T.dejaron },
        { e: "👣", x: 740, y: 1180, s: 160, d: T.dejaron+0.8, mov: "late" },
        { e: "+50 años", x: 540, y: 1380, s: 80, d: T.cincuenta, mov: "crece", txt: true, color: C.yellow },
      ]}
      bucle={{ d: T.final, hasta: T.viento, texto: "qué más dejaron allá arriba: al final" }}
    />
  );
};

export const Sin: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.viento, T.polvo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.viento, "en la Luna no hay viento"], [T.lluvia, "ni lluvia"], [T.aire, "ni aire que la borre"]]}
      piezas={[
        { e: "🌬️", x: 300, y: 1060, s: 140, d: T.viento },
        { e: "❌", x: 300, y: 1060, s: 180, d: T.viento+0.3 },
        { e: "🌧️", x: 540, y: 1060, s: 140, d: T.lluvia },
        { e: "❌", x: 540, y: 1060, s: 180, d: T.lluvia+0.3 },
        { e: "💨", x: 780, y: 1060, s: 140, d: T.aire },
        { e: "❌", x: 780, y: 1060, s: 180, d: T.aire+0.3 },
      ]}
      fx={[{ k: "onda", d: T.aire+0.3, x: 540, y: 1060, color: C.yellow }]}
    />
  );
};

export const Polvo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.polvo, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.polvo, "el polvo lunar no está redondeado"], [T.afilados, "sus granos son afilados"], [T.traban, "y se traban entre sí"], [T.arena, "como arena mojada"], [T.millones, "podría durar millones de años"]]}
      piezas={[
        { e: "🔺", x: 380, y: 1000, s: 90, d: T.afilados, mov: "gira" },
        { e: "🔺", x: 540, y: 1000, s: 90, d: T.afilados+0.2, mov: "gira" },
        { e: "🔺", x: 700, y: 1000, s: 90, d: T.afilados+0.4, mov: "gira" },
        { e: "🏖️", x: 540, y: 1240, s: 150, d: T.arena, mov: "sube" },
        { e: "👣", x: 540, y: 1060, s: 180, d: T.millones, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.millones, x: 540, y: 1060, color: C.yellow, r: 200 }]}
    />
  );
};

export const Objetos: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y qué más dejaron?"], [T.banderas, "banderas"], [T.golf, "pelotas de golf"], [T.foto, "una foto familiar"], [T.espejos, "espejos para medir la distancia con láser"], [T.bolsas, "y casi 100 bolsas de desechos humanos"]]}
      piezas={[
        { e: "🚩", x: 300, y: 980, s: 110, d: T.banderas, mov: "cae" },
        { e: "⛳", x: 540, y: 980, s: 110, d: T.golf, mov: "cae" },
        { e: "🖼️", x: 780, y: 980, s: 110, d: T.foto, mov: "cae" },
        { e: "🪞", x: 380, y: 1240, s: 120, d: T.espejos, mov: "sube" },
        { e: "💩", x: 700, y: 1240, s: 120, d: T.bolsas, mov: "sube" },
      ]}
      fx={[{ k: "rayo", d: T.laser, x: 380, y: 1240, color: C.red }, { k: "destello", d: T.bolsas, x: 700, y: 1240, color: C.orange }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
