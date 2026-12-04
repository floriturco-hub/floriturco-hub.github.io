import { interpolate } from "remotion";
import { Escena, Pieza, Portada } from "../components/Plantilla6";
import { C, clamp, useT } from "../theme";

// Instantes clave (s) de public/audio/camaleoncolor/narracion.wav, alineamiento de ElevenLabs. Calidad alta (estilo.md §11).
// Camaleones (Teyssier et al., Ginebra, 2015): iridóforos con nanocristales de guanina en red; relajado reflejan azul (con pigmento amarillo se ve verde); excitado, la red se expande y refleja longitudes más largas. Cambian para comunicarse y termorregular.
export const T = {
  piel: 2.25, // piel
  minutos: 4.95, // minutos
  final: 6.04, // final
  n2015: 9.38, // 2015
  cristales: 14.22, // cristales
  tranquilo: 17.13, // tranquilo
  azul: 19.93, // azul
  verde: 22.14, // verde
  excita: 23.13, // excita
  separan: 25.75, // separan
  rojo: 29.53, // rojo
  yp: 30.33, // ¿Y
  comunicarse: 33.24, // comunicarse
  rival: 34.62, // rival
  calentarse: 36.51, // calentarse
  eso: 38.55, // eso
  fin: 40.29, // FIN
};

const FONDO = "#142A1C";
const P: Pieza[] = [
  { e: "🦎", x: 540, y: 1060, s: 340 },
];

export const Gancho: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [0, T.piel], [1.12, 1])} q={interpolate(t, [0.6, 0.9], [0, 1], clamp)} fondo={FONDO} piezas={P} flash />;
};

export const Bucle: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.piel, T.n2015], [1, 1.05])}
      fondo={FONDO}
      piezas={[
        { e: "🦎", x: 540, y: 1060, s: 280, d: T.piel, mov: "late" },
        { e: "🟢", x: 300, y: 1320, s: 80, d: T.piel+0.3 },
        { e: "🟡", x: 540, y: 1320, s: 80, d: T.piel+0.9 },
        { e: "🔴", x: 780, y: 1320, s: 80, d: T.piel+1.5 },
      ]}
      fx={[{ k: "particulas", d: T.minutos, x: 540, y: 1060, color: C.yellow }]}
      bucle={{ d: T.final, hasta: T.n2015, texto: "por qué casi nunca lo hace para esconderse: al final" }}
    />
  );
};

export const Cristales: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.n2015, T.tranquilo], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.n2015, "Ginebra, 2015"], [T.cristales, "células con diminutos cristales en red"]]}
      piezas={[
        { e: "🔬", x: 300, y: 980, s: 150, d: T.n2015 },
        { e: "💎", x: 700, y: 1040, s: 200, d: T.cristales, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.cristales, x: 700, y: 1040, color: C.purpleLight, r: 180 }]}
    >
      <g opacity={0.6}>{[0,1,2,3,4].map((i) => [0,1,2,3].map((j) => <circle key={i * 4 + j} cx={600 + i * 50} cy={1200 + j * 40} r={10} fill="#7AD8F8" />))}</g>
    </Escena>
  );
};

export const Tranquilo: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.tranquilo, T.excita], [1, 1.05])}
      fondo={FONDO}
      titulos={[[T.tranquilo, "tranquilo: cristales juntos"], [T.azul, "reflejan luz azul"], [T.verde, "con su pigmento amarillo, se ve verde"]]}
      piezas={[
        { e: "😌", x: 540, y: 960, s: 160, d: T.tranquilo },
        { e: "🔵", x: 360, y: 1220, s: 120, d: T.azul },
        { e: "➕", x: 540, y: 1220, s: 80, d: T.verde },
        { e: "🟡", x: 720, y: 1220, s: 120, d: T.verde },
      ]}
      fx={[{ k: "destello", d: T.verde, x: 540, y: 1060, color: C.cyan, r: 200 }]}
    />
  );
};

export const Excitado: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.excita, T.yp], [1, 1.05])}
      fondo={FONDO}
      golpe={T.excita}
      titulos={[[T.excita, "excitado, la piel se estira"], [T.separan, "los cristales se separan"], [T.separan+1, "y reflejan colores más cálidos"]]}
      piezas={[
        { e: "😠", x: 540, y: 960, s: 160, d: T.excita, mov: "late" },
        { e: "↔️", x: 540, y: 1160, s: 140, d: T.separan },
        { e: "🟡", x: 340, y: 1320, s: 90, d: T.rojo-1.4 },
        { e: "🟠", x: 540, y: 1320, s: 90, d: T.rojo-0.7 },
        { e: "🔴", x: 740, y: 1320, s: 90, d: T.rojo },
      ]}
      fx={[{ k: "onda", d: T.separan, x: 540, y: 1160, color: C.orange }]}
    />
  );
};

export const Para: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return (
    <Escena
      t={t}
      zoom={interpolate(t, [T.yp, T.eso], [1, 1.06])}
      fondo={FONDO}
      titulos={[[T.yp, "¿y por qué no para esconderse?"], [T.comunicarse, "sobre todo para comunicarse"], [T.rival, "asustar a un rival o atraer pareja"], [T.calentarse, "y para calentarse oscureciéndose"]]}
      piezas={[
        { e: "💬", x: 300, y: 1000, s: 150, d: T.comunicarse, mov: "late" },
        { e: "🦎", x: 540, y: 1040, s: 200, d: T.rival },
        { e: "❤️", x: 780, y: 1000, s: 120, d: T.rival+0.8, mov: "flota" },
        { e: "☀️", x: 540, y: 1270, s: 130, d: T.calentarse, mov: "gira" },
      ]}
      fx={[{ k: "destello", d: T.calentarse, x: 540, y: 1270, color: C.yellow }]}
    />
  );
};

export const Cierre: React.FC<{ readonly t0: number }> = ({ t0 }) => {
  const t = useT(t0);
  return <Portada t={t} zoom={interpolate(t, [T.eso, T.fin + 0.5], [1, 1.12])} q={0} fondo={FONDO} piezas={P} />;
};
