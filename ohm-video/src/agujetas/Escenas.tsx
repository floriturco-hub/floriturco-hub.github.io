import { interpolate } from "remotion";
import { Escena, Portada, Pieza } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/agujetas/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Agujetas (DOMS): no son cristales de ácido láctico (el lactato se elimina en 1-2 h); son microrroturas en las fibras
// e inflamación al repararlas; aparecen a las 12-24 h, pico a las 24-72 h. Las provoca sobre todo la contracción excéntrica.
export const T = {
  haces: 1.75, // haces
  nuevo: 2.54, // nuevo
  final: 4.80, // final
  cristales: 8.87, // cristales
  falso: 10.98, // falso
  lactato: 11.74, // lactato
  microrroturas: 16.66, // microrroturas
  inflamacion: 19.93, // inflamación
  aparece: 23.64, // aparece
  maximo: 26.73, // máximo
  fuerte: 30.25, // fuerte
  yp: 31.05, // ¿Y
  frenar: 33.09, // frenar
  escaleras: 35.71, // escaleras
  eso: 37.45, // eso
  fin: 39.05, // FIN
};

const FONDO = "#24142A";
const P: Pieza[] = [
  { e: "🏋️", x: 400, y: 1060, s: 300 },
  { e: "😖", x: 720, y: 960, s: 150 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.haces], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.haces, T.cristales], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🏃", x: 300, y: 1060, s: 220, d: T.haces, mov: "der" },
        { e: "😊", x: 300, y: 860, s: 90, d: T.haces + 0.3, h: T.nuevo + 0.8 },
        { e: "🌅", x: 720, y: 1000, s: 200, d: T.nuevo + 0.5, mov: "cae" },
        { e: "😫", x: 720, y: 1200, s: 120, d: T.nuevo + 1 },
      ]}
      fx={[{ k: "destello", d: T.nuevo + 1, x: 720, y: 1200, color: C.red }]}
      bucle={{ d: T.final, hasta: T.cristales, texto: "qué movimiento las provoca más: al final" }}
    />
  );
};

export const Mito: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.cristales, T.microrroturas], [1, 1.05])}
      fondo={FONDO}
      golpe={T.falso}
      titulos={[
        [T.cristales, "¿cristales de ácido láctico?"],
        [T.falso, "falso"],
        [T.lactato, "el lactato se va en un par de horas"],
      ]}
      piezas={[
        { e: "💎", x: 540, y: 1040, s: 240, d: T.cristales, h: T.lactato, mov: "gira" },
        { e: "❌", x: 540, y: 1040, s: 320, d: T.falso, h: T.lactato },
        { e: "⏱️", x: 540, y: 1040, s: 240, d: T.lactato + 0.2, mov: "late" },
        { e: "2 h", x: 540, y: 1300, s: 80, d: T.lactato + 0.8, txt: true, color: C.cyan },
      ]}
      fx={[{ k: "onda", d: T.falso, x: 540, y: 1040, color: C.red }]}
    />
  );
};

export const Fibras: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  const rot = interpolate(t, [T.microrroturas, T.microrroturas + 0.6], [0, 1], clamp);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.microrroturas, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[
        [T.microrroturas, "microrroturas en las fibras"],
        [T.inflamacion, "inflamación para repararlas"],
        [T.aparece, "dolor: de 12 a 24 horas después"],
        [T.maximo, "máximo a los dos días"],
        [T.fuerte, "y el músculo queda más fuerte"],
      ]}
      piezas={[
        { e: "🔥", x: 540, y: 1260, s: 130, d: T.inflamacion, h: T.aparece, mov: "late" },
        { e: "🕛", x: 540, y: 1260, s: 130, d: T.aparece, h: T.fuerte },
        { e: "💪", x: 540, y: 1260, s: 160, d: T.fuerte, mov: "crece" },
      ]}
      fx={[
        { k: "particulas", d: T.microrroturas + 0.4, x: 540, y: 980, color: C.red },
        { k: "destello", d: T.fuerte, x: 540, y: 1260, color: C.yellow },
      ]}
    >
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <rect x={220} y={900 + i * 30} width={300 - (i % 2) * 30 * rot} height={20} rx={10} fill="#C8505A" />
          <rect x={560 + (i % 2) * 30 * rot} y={900 + i * 30} width={300 - (i % 2) * 30 * rot} height={20} rx={10} fill="#C8505A" />
        </g>
      ))}
    </Escena>
  );
};

export const Frenar: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[
        [T.yp, "¿y cuál las provoca más?"],
        [T.frenar, "frenar mientras el músculo se estira"],
      ]}
      piezas={[
        { e: "🦵", x: 540, y: 1000, s: 220, d: T.frenar, mov: "late" },
        { e: "⬇️", x: 300, y: 1120, s: 120, d: T.escaleras, mov: "sube" },
        { e: "🏔️", x: 780, y: 1120, s: 160, d: T.escaleras + 0.5, mov: "sube" },
      ]}
      fx={[{ k: "onda", d: T.frenar, x: 540, y: 1000, color: C.orange }]}
      tarjeta={{ d: T.escaleras + 0.4, texto: "🪜 bajar escaleras o una montaña" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
