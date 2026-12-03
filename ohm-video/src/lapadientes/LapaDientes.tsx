import narracion from "../../guion/lapadientes/narracion.json";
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
  Gancho,
  Hierro,
  Ingenieros,
  Lengua,
  T,
} from "./Escenas";

export const DURACION_LAPADIENTES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LapaDientes: React.FC = () => (
  <Short
    carpeta="lapadientes"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.seda, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.seda, hasta: T.lapa, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lengua", desde: T.lapa, hasta: T.hierro, render: (t0) => <Lengua t0={t0} /> },
      { nombre: "Hierro", desde: T.hierro, hasta: T.yp, render: (t0) => <Hierro t0={t0} /> },
      { nombre: "Ingenieros", desde: T.yp, hasta: T.eso, render: (t0) => <Ingenieros t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Rádula", T.dientes, T.hierro, C.cyan],
      ["Goethita", T.goethita, T.yp, C.orange],
    ]}
    tics={[0.6, T.dientes, T.record]}
  />
);
