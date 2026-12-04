import narracion from "../../guion/lapizplomo/narracion.json";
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
  Dureza,
  Escribe,
  Gancho,
  Grafito,
  Nombre,
  T,
} from "./Escenas";

export const DURACION_LAPIZPLOMO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LapizPlomo: React.FC = () => (
  <Short
    carpeta="lapizplomo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.decimos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.decimos, hasta: T.grafito, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Grafito", desde: T.grafito, hasta: T.inglaterra, render: (t0) => <Grafito t0={t0} /> },
      { nombre: "Nombre", desde: T.inglaterra, hasta: T.cuanta, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Dureza", desde: T.cuanta, hasta: T.yp, render: (t0) => <Dureza t0={t0} /> },
      { nombre: "Escribe", desde: T.yp, hasta: T.eso, render: (t0) => <Escribe t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin un gramo de plomo", T.decimos, T.grafito, C.cyan],
      ["grafito y arcilla", T.grafito, T.inglaterra, C.yellow],
      ["el falso plomo", T.inglaterra, T.cuanta, C.orange],
      ["H o B", T.cuanta, T.yp, C.purple],
      ["50 kilómetros", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.gramo, T.arcilla, T.llamo, T.negros, T.cincuenta]}
  />
);
