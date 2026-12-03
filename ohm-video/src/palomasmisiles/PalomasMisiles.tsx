import narracion from "../../guion/palomasmisiles/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bomba,
  Bucle,
  Cancelado,
  Cierre,
  Gancho,
  Skinner,
  T,
} from "./Escenas";

export const DURACION_PALOMASMISILES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PalomasMisiles: React.FC = () => (
  <Short
    carpeta="palomasmisiles"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.segunda, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.segunda, hasta: T.skinner, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Skinner", desde: T.skinner, hasta: T.tres, render: (t0) => <Skinner t0={t0} /> },
      { nombre: "Bomba", desde: T.tres, hasta: T.yp, render: (t0) => <Bomba t0={t0} /> },
      { nombre: "Cancelado", desde: T.yp, hasta: T.eso, render: (t0) => <Cancelado t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Proyecto Pigeon", T.tres, T.yp, C.cyan],
      ["Llegó la electrónica", T.electronicos, T.eso, C.yellow],
    ]}
    tics={[0.6, T.picotear, T.sensores]}
  />
);
