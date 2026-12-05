import narracion from "../../guion/cuarentena40/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Semanas,
  E1Lapesteneg,
  E240dias,
  E3Numerosagr,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CUARENTENA40_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Cuarentena40: React.FC = () => (
  <Short
    carpeta="cuarentena40"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.aislan, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Semanas", desde: T.aislan, hasta: T.peste, render: (t0) => <E0Semanas t0={t0} /> },
      { nombre: "E1Lapesteneg", desde: T.peste, hasta: T.venecia, render: (t0) => <E1Lapesteneg t0={t0} /> },
      { nombre: "E240dias", desde: T.venecia, hasta: T.yp, render: (t0) => <E240dias t0={t0} /> },
      { nombre: "E3Numerosagr", desde: T.yp, hasta: T.eso, render: (t0) => <E3Numerosagr t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["semanas", T.aislan, T.peste, C.purpleLight],
      ["la peste negra", T.peste, T.venecia, C.yellow],
      ["40 días", T.venecia, T.yp, C.cyan],
      ["número sagrado", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.semanas, T.treinta, T.funcionaba, T.religioso]}
  />
);
