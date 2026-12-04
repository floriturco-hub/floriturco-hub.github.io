import narracion from "../../guion/maraton42/narracion.json";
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
  Leyenda,
  Londres,
  Palco,
  T,
} from "./Escenas";

export const DURACION_MARATON42_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Maraton42: React.FC = () => (
  <Short
    carpeta="maraton42"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.leyenda, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.leyenda, hasta: T.batalla, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Leyenda", desde: T.batalla, hasta: T.londres, render: (t0) => <Leyenda t0={t0} /> },
      { nombre: "Londres", desde: T.londres, hasta: T.yp, render: (t0) => <Londres t0={t0} /> },
      { nombre: "Palco", desde: T.yp, hasta: T.eso, render: (t0) => <Palco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["la leyenda del mensajero", T.leyenda, T.batalla, C.yellow],
      ["unos 40 km", T.batalla, T.londres, C.orange],
      ["Londres 1908", T.londres, T.yp, C.cyan],
      ["el palco real", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.griego, T.cuarenta, T.windsor, T.noventa, T.palco]}
  />
);
