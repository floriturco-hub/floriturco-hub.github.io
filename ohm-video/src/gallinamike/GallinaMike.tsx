import narracion from "../../guion/gallinamike/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cerebro,
  Cierre,
  Corte,
  Gancho,
  Muerte,
  T,
} from "./Escenas";

export const DURACION_GALLINAMIKE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GallinaMike: React.FC = () => (
  <Short
    carpeta="gallinamike"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cuarenta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cuarenta, hasta: T.mike, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Corte", desde: T.mike, hasta: T.cerebro, render: (t0) => <Corte t0={t0} /> },
      { nombre: "Cerebro", desde: T.cerebro, hasta: T.yp, render: (t0) => <Cerebro t0={t0} /> },
      { nombre: "Muerte", desde: T.yp, hasta: T.eso, render: (t0) => <Muerte t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Un coágulo", T.coagulo, T.cerebro, C.red],
      ["Base del cerebro", T.cerebro, T.yp, C.cyan],
    ]}
    tics={[0.6, T.coagulo, T.atraganto]}
  />
);
