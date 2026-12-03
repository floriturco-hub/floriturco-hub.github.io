import narracion from "../../guion/uvaplasma/narracion.json";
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
  Estudio,
  Gancho,
  Peligro,
  Plasma,
  T,
} from "./Escenas";

export const DURACION_UVAPLASMA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const UvaPlasma: React.FC = () => (
  <Short
    carpeta="uvaplasma"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.metes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.metes, hasta: T.diecinueve, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Estudio", desde: T.diecinueve, hasta: T.mitad, render: (t0) => <Estudio t0={t0} /> },
      { nombre: "Plasma", desde: T.mitad, hasta: T.yp, render: (t0) => <Plasma t0={t0} /> },
      { nombre: "Peligro", desde: T.yp, hasta: T.eso, render: (t0) => <Peligro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ondas encogidas", T.encogen, T.mitad, C.cyan],
      ["Plasma", T.electrones, T.yp, C.purple],
    ]}
    tics={[0.6, T.chispas, T.tocan, T.electrones]}
  />
);
