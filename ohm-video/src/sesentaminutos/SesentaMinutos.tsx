import narracion from "../../guion/sesentaminutos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Divisores,
  Egipto,
  Gancho,
  Manos,
  T,
} from "./Escenas";

export const DURACION_SESENTAMINUTOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SesentaMinutos: React.FC = () => (
  <Short
    carpeta="sesentaminutos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.contamos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.contamos, hasta: T.babilonios, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Divisores", desde: T.babilonios, hasta: T.manos, render: (t0) => <Divisores t0={t0} /> },
      { nombre: "Manos", desde: T.manos, hasta: T.yp, render: (t0) => <Manos t0={t0} /> },
      { nombre: "Egipto", desde: T.yp, hasta: T.eso, render: (t0) => <Egipto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["60 se divide entre casi todo", T.divide, T.manos, C.yellow],
      ["12 falanges × 5 dedos", T.pulgar, T.yp, C.cyan],
    ]}
    tics={[0.6, T.treinta, T.noche]}
  />
);
