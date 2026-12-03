import narracion from "../../guion/newtonmanzana/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  ArbolHoy,
  Bucle,
  Cierre,
  Gancho,
  Gravedad,
  Jardin,
  T,
} from "./Escenas";

export const DURACION_NEWTONMANZANA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NewtonManzana: React.FC = () => (
  <Short
    carpeta="newtonmanzana"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.seguro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.seguro, hasta: T.conto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Jardin", desde: T.conto, hasta: T.pregunto, render: (t0) => <Jardin t0={t0} /> },
      { nombre: "Gravedad", desde: T.pregunto, hasta: T.yp, render: (t0) => <Gravedad t0={t0} /> },
      { nombre: "ArbolHoy", desde: T.yp, hasta: T.eso, render: (t0) => <ArbolHoy t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["No le golpeó", T.golpeo, T.pregunto, C.red],
      ["Gravedad", T.luna, T.yp, C.cyan],
    ]}
    tics={[0.6, T.golpeo, T.gravedad]}
  />
);
