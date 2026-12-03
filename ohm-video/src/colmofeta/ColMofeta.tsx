import narracion from "../../guion/colmofeta/narracion.json";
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
  Derrite,
  Gancho,
  Olor,
  Quema,
  T,
} from "./Escenas";

export const DURACION_COLMOFETA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ColMofeta: React.FC = () => (
  <Short
    carpeta="colmofeta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.bosques, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.bosques, hasta: T.col, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Quema", desde: T.col, hasta: T.veinte, render: (t0) => <Quema t0={t0} /> },
      { nombre: "Derrite", desde: T.veinte, hasta: T.yo, render: (t0) => <Derrite t0={t0} /> },
      { nombre: "Olor", desde: T.yo, hasta: T.eso, render: (t0) => <Olor t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Produce su propio calor", T.calor, T.alrededor, C.yellow],
      ["Atrae moscas con olor a carroña", T.escarabajos, T.eso, C.cyan],
    ]}
    tics={[0.6, T.calor, T.alrededor]}
  />
);
