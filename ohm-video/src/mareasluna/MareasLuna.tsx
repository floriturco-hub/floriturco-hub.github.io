import narracion from "../../guion/mareasluna/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Bulto,
  Cierre,
  Dos,
  Gancho,
  Gira,
  Gravedad,
  T,
} from "./Escenas";

export const DURACION_MAREASLUNA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MareasLuna: React.FC = () => (
  <Short
    carpeta="mareasluna"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.veces, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.veces, hasta: T.atrae, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gravedad", desde: T.atrae, hasta: T.oceano, render: (t0) => <Gravedad t0={t0} /> },
      { nombre: "Bulto", desde: T.oceano, hasta: T.mientras, render: (t0) => <Bulto t0={t0} /> },
      { nombre: "Gira", desde: T.mientras, hasta: T.yp, render: (t0) => <Gira t0={t0} /> },
      { nombre: "Dos", desde: T.yp, hasta: T.eso, render: (t0) => <Dos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["dos veces al día", T.veces, T.atrae, C.cyan],
      ["más cerca, más fuerte", T.atrae, T.oceano, C.yellow],
      ["el agua se amontona", T.oceano, T.mientras, C.cyan],
      ["cada playa pasa debajo", T.mientras, T.yp, C.orange],
      ["el otro lado", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.sube, T.fuerte, T.amontona, T.debajo, T.otro]}
  />
);
