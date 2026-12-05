import narracion from "../../guion/polillaluz/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Dandovuelt,
  E1Lateoriavi,
  E2Laespaldaa,
  E3Bocaabajo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_POLILLALUZ_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PolillaLuz: React.FC = () => (
  <Short
    carpeta="polillaluz"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.lampara, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Dandovuelt", desde: T.lampara, hasta: T.luna, render: (t0) => <E0Dandovuelt t0={t0} /> },
      { nombre: "E1Lateoriavi", desde: T.luna, hasta: T.espalda, render: (t0) => <E1Lateoriavi t0={t0} /> },
      { nombre: "E2Laespaldaa", desde: T.espalda, hasta: T.yp, render: (t0) => <E2Laespaldaa t0={t0} /> },
      { nombre: "E3Bocaabajo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Bocaabajo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["dando vueltas", T.lampara, T.luna, C.purpleLight],
      ["la teoría vieja", T.luna, T.espalda, C.yellow],
      ["la espalda al cielo", T.espalda, T.yp, C.cyan],
      ["boca abajo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.vueltas, T.dimensiones, T.circulos, T.suelo]}
  />
);
