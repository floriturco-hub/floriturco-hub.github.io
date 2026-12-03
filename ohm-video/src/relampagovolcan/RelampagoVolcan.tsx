import narracion from "../../guion/relampagovolcan/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Ceniza,
  Cierre,
  Gancho,
  Record,
  Separa,
  T,
} from "./Escenas";

export const DURACION_RELAMPAGOVOLCAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RelampagoVolcan: React.FC = () => (
  <Short
    carpeta="relampagovolcan"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.columna, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.columna, hasta: T.trocitos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ceniza", desde: T.trocitos, hasta: T.pequenas, render: (t0) => <Ceniza t0={t0} /> },
      { nombre: "Separa", desde: T.pequenas, hasta: T.yp, render: (t0) => <Separa t0={t0} /> },
      { nombre: "Record", desde: T.yp, hasta: T.eso, render: (t0) => <Record t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Carga por fricción", T.chocan, T.globo, C.cyan],
      ["Separación de cargas", T.separan, T.yp, C.yellow],
    ]}
    tics={[0.6, T.salta, T.doscientos]}
  />
);
