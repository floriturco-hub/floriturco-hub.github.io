import narracion from "../../guion/diasperdidos/narracion.json";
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
  Error,
  Gancho,
  Gregorio,
  Revolucion,
  T,
} from "./Escenas";

export const DURACION_DIASPERDIDOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DiasPerdidos: React.FC = () => (
  <Short
    carpeta="diasperdidos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.quinientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.quinientos, hasta: T.calendario, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Error", desde: T.calendario, hasta: T.gregorio, render: (t0) => <Error t0={t0} /> },
      { nombre: "Gregorio", desde: T.gregorio, hasta: T.yp, render: (t0) => <Gregorio t0={t0} /> },
      { nombre: "Revolucion", desde: T.yp, hasta: T.eso, render: (t0) => <Revolucion t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["10 días de error", T.siglos, T.gregorio, C.red],
      ["Octubre en noviembre", T.rusia, T.eso, C.purple],
    ]}
    tics={[0.6, T.plumazo, T.noviembre]}
  />
);
