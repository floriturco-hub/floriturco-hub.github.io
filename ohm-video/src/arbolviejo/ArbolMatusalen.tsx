import narracion from "../../guion/arbolviejo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unpino,
  E1Matusalen,
  E2Vidalenta,
  E3Eltalado,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ARBOLVIEJO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArbolMatusalen: React.FC = () => (
  <Short
    carpeta="arbolviejo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pino, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unpino", desde: T.pino, hasta: T.matusalen, render: (t0) => <E0Unpino t0={t0} /> },
      { nombre: "E1Matusalen", desde: T.matusalen, hasta: T.tres, render: (t0) => <E1Matusalen t0={t0} /> },
      { nombre: "E2Vidalenta", desde: T.tres, hasta: T.yp, render: (t0) => <E2Vidalenta t0={t0} /> },
      { nombre: "E3Eltalado", desde: T.yp, hasta: T.eso, render: (t0) => <E3Eltalado t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un pino", T.pino, T.matusalen, C.purpleLight],
      ["Matusalén", T.matusalen, T.tres, C.yellow],
      ["vida lenta", T.tres, T.yp, C.cyan],
      ["el talado", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.california, T.secreta, T.resina, T.anillos]}
  />
);
