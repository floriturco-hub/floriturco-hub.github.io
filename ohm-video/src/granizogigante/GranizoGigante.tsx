import narracion from "../../guion/granizogigante/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Ascensor,
  Bucle,
  Cae,
  Cierre,
  Gancho,
  Nucleo,
  Record,
  T,
} from "./Escenas";

export const DURACION_GRANIZOGIGANTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GranizoGigante: React.FC = () => (
  <Short
    carpeta="granizogigante"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tormentas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.tormentas, hasta: T.gotita, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nucleo", desde: T.gotita, hasta: T.viento, render: (t0) => <Nucleo t0={t0} /> },
      { nombre: "Ascensor", desde: T.viento, hasta: T.pesa, render: (t0) => <Ascensor t0={t0} /> },
      { nombre: "Cae", desde: T.pesa, hasta: T.yp, render: (t0) => <Cae t0={t0} /> },
      { nombre: "Record", desde: T.yp, hasta: T.asi, render: (t0) => <Record t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Se congela capa por capa", T.capa, T.viento, C.cyan],
      ["Sube y baja muchas veces", T.subir, T.pesa, C.yellow],
    ]}
    tics={[0.6, T.cien, T.veinte]}
  />
);
