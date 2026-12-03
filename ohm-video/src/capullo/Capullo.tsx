import narracion from "../../guion/capullo/narracion.json";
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
  Construye,
  Discos,
  Gancho,
  Memoria,
  Sopa,
  T,
} from "./Escenas";

export const DURACION_CAPULLO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Capullo: React.FC = () => (
  <Short
    carpeta="capullo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.oruga, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.oruga, hasta: T.suelta, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Sopa", desde: T.suelta, hasta: T.pero, render: (t0) => <Sopa t0={t0} /> },
      { nombre: "Discos", desde: T.pero, hasta: T.ahora, render: (t0) => <Discos t0={t0} /> },
      { nombre: "Construye", desde: T.ahora, hasta: T.yq, render: (t0) => <Construye t0={t0} /> },
      { nombre: "Memoria", desde: T.yq, hasta: T.eso, render: (t0) => <Memoria t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La oruga se digiere a sí misma", T.digieren, T.pero, C.yellow],
      ["Discos imaginales: el plano del adulto", T.antena, T.yq, C.cyan],
    ]}
    tics={[0.6, T.celulas, T.polillas]}
  />
);
