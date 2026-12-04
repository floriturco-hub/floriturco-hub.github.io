import narracion from "../../guion/tiburondientes/narracion.json";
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
  Cinta,
  Fosiles,
  Gancho,
  Raices,
  T,
} from "./Escenas";

export const DURACION_TIBURONDIENTES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TiburonDientes: React.FC = () => (
  <Short
    carpeta="tiburondientes"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.puede, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.puede, hasta: T.raices, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Raices", desde: T.raices, hasta: T.fila, render: (t0) => <Raices t0={t0} /> },
      { nombre: "Cinta", desde: T.fila, hasta: T.yp, render: (t0) => <Cinta t0={t0} /> },
      { nombre: "Fosiles", desde: T.yp, hasta: T.eso, render: (t0) => <Fosiles t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["más de 20.000 dientes", T.puede, T.raices, C.cyan],
      ["dientes sin raíces", T.raices, T.fila, C.red],
      ["una cinta transportadora", T.fila, T.yp, C.yellow],
      ["playas de dientes", T.yp, T.eso, C.orange],
    ]}
    tics={[0.6, T.mil, T.encia, T.avanza, T.megalodon]}
  />
);
