import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/lunasismos/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  roca: 2.22, // roca
  volcanes: 3.93, // volcanes
  final: 5.46, // final
  apolo: 9.27, // Apolo
  sismografos: 10.14, // sismógrafos
  lunamotos: 13.13, // lunamotos
  gravedad: 19.34, // gravedad
  goma: 22.07, // goma
  meteoritos: 26.04, // meteoritos
  encogiendo: 27.86, // encogiendo
  yp: 31.05, // ¿Y
  agua: 32.47, // agua
  hora: 35.53, // hora
  campana: 36.29, // campana
  eso: 37.31, // eso
  fin: 39.20, // FIN
};

const FONDO = "#16161E";
const P: Pieza[] = [
  { e: "🌑", x: 540, y: 1060, s: 300 },
  { e: "📈", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.roca], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0Rocamuerta: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.roca, T.apolo], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🪨", x: 330, y: 1080, s: 170, d: T.roca, mov: "late" },
        { e: "🌋", x: 750, y: 1080, s: 170, d: T.volcanes },
      ]}
      bucle={{ d: T.final, hasta: T.apolo, texto: "cuánto tiempo vibra: al final" }}
    />
  );
};

export const E1Sismografo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.apolo, T.gravedad], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.apolo, "los astronautas del Apolo"], [T.sismografos, "dejaron sismógrafos"], [T.lunamotos, "miles de lunamotos"]]}
      piezas={[
        { e: "🚀", x: 330, y: 1000, s: 150, d: T.apolo, mov: "flota" },
        { e: "📈", x: 750, y: 1000, s: 150, d: T.sismografos, mov: "crece" },
        { e: "🌑", x: 540, y: 1290, s: 150, d: T.lunamotos, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.lunamotos, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Causas: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.gravedad, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.gravedad, "la gravedad de la Tierra"], [T.goma, "como una pelota de goma"], [T.meteoritos, "impacto de meteoritos"], [T.encogiendo, "se está encogiendo"]]}
      piezas={[
        { e: "🌍", x: 330, y: 1000, s: 135, d: T.gravedad, mov: "sube" },
        { e: "⚽", x: 750, y: 1000, s: 135, d: T.goma, mov: "izq" },
        { e: "☄️", x: 330, y: 1290, s: 135, d: T.meteoritos, mov: "der" },
        { e: "🤏", x: 750, y: 1290, s: 135, d: T.encogiendo, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.encogiendo, x: 750, y: 1290, color: C.cyan }, { k: "particulas", d: T.encogiendo, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Unacampana: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y la vibración?"], [T.agua, "sin agua"], [T.hora, "más de una hora"], [T.campana, "como una campana"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 135, d: T.yp, mov: "late" },
        { e: "💧", x: 750, y: 1000, s: 135, d: T.agua },
        { e: "⏳", x: 330, y: 1290, s: 135, d: T.hora, mov: "flota" },
        { e: "🔔", x: 750, y: 1290, s: 135, d: T.campana, mov: "crece" },
      ]}
      fx={[{ k: "destello", d: T.campana, x: 750, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.campana+0.8, texto: "🌑 una Luna que tiembla" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
