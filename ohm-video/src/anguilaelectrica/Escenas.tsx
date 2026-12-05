import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/anguilaelectrica/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// 
export const T = {
  descargas: 4.07, // descargas
  ochocientos: 5.13, // ochocientos
  final: 6.98, // final
  pariente: 10.84, // pariente
  electrocitos: 15.27, // electrocitos
  pilas: 17.09, // pilas
  decima: 19.56, // décima
  serie: 23.49, // serie
  paralizar: 27.05, // paralizar
  yp: 28.58, // ¿Y
  enemigo: 32.58, // enemigo
  directo: 34.11, // directo
  eso: 37.02, // eso
  fin: 38.98, // FIN
};

const FONDO = "#1A1E2A";
const P: Pieza[] = [
  { e: "⚡", x: 540, y: 1060, s: 300 },
  { e: "🐍", x: 800, y: 870, s: 130 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.descargas], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const E0800voltios: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.descargas, T.pariente], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "⚡", x: 330, y: 1080, s: 170, d: T.descargas, mov: "late" },
        { e: "800 V", x: 750, y: 1080, s: 127, d: T.ochocientos, mov: "crece", txt: true, color: C.white },
      ]}
      bucle={{ d: T.final, hasta: T.pariente, texto: "por qué salta del agua: al final" }}
    />
  );
};

export const E1Noesanguil: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.pariente, T.decima], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.pariente, "es pariente de los peces cuchillo"], [T.electrocitos, "está lleno de electrocitos"], [T.pilas, "funcionan como pilas"]]}
      piezas={[
        { e: "🐟", x: 330, y: 1000, s: 150, d: T.pariente, mov: "flota" },
        { e: "🔋", x: 750, y: 1000, s: 150, d: T.electrocitos, mov: "crece" },
        { e: "🔋", x: 540, y: 1290, s: 150, d: T.pilas, mov: "cae" },
      ]}
      fx={[{ k: "destello", d: T.pilas, x: 540, y: 1290, color: C.yellow }]}
    />
  );
};

export const E2Pilasenser: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.decima, T.yp], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.decima, "cada una da una décima de voltio"], [T.serie, "miles en serie se suman"], [T.paralizar, "paraliza a sus presas"]]}
      piezas={[
        { e: "0,1 V", x: 330, y: 1000, s: 112, d: T.decima, mov: "crece", txt: true, color: C.cyan },
        { e: "🔗", x: 750, y: 1000, s: 150, d: T.serie, mov: "izq" },
        { e: "⚡", x: 540, y: 1290, s: 150, d: T.paralizar, mov: "der" },
      ]}
      fx={[{ k: "destello", d: T.paralizar, x: 540, y: 1290, color: C.cyan }, { k: "particulas", d: T.paralizar, x: 540, y: 1150, color: C.cyan }]}
    />
  );
};

export const E3Elsalto: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué salta?"], [T.enemigo, "se pega a su enemigo"], [T.directo, "la corriente pasa directo"]]}
      piezas={[
        { e: "❓", x: 330, y: 1000, s: 150, d: T.yp, mov: "late" },
        { e: "🐊", x: 750, y: 1000, s: 150, d: T.enemigo, mov: "late" },
        { e: "⚡", x: 540, y: 1290, s: 150, d: T.directo },
      ]}
      fx={[{ k: "destello", d: T.directo, x: 540, y: 1290, color: C.yellow }]}
      tarjeta={{ d: T.directo+0.8, texto: "⚡ miles de pilas en fila" }}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
