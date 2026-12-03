import narracion from "../../guion/perezoso/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Algas,
  Baja,
  Bucle,
  Cierre,
  Gancho,
  Peligro,
  Polillas,
  T,
} from "./Escenas";

export const DURACION_PEREZOSO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Perezoso: React.FC = () => (
  <Short
    carpeta="perezoso"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.selva, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.selva, hasta: T.tres, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Baja", desde: T.tres, hasta: T.lentisimo, render: (t0) => <Baja t0={t0} /> },
      { nombre: "Peligro", desde: T.lentisimo, hasta: T.yp, render: (t0) => <Peligro t0={t0} /> },
      { nombre: "Polillas", desde: T.yp, hasta: T.cientificos, render: (t0) => <Polillas t0={t0} /> },
      { nombre: "Algas", desde: T.cientificos, hasta: T.eso, render: (t0) => <Algas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Baja al suelo solo para ir al baño", T.necesidades, T.lentisimo, C.yellow],
      ["Polillas, caca y algas: un ciclo", T.algas, T.eso, C.cyan],
    ]}
    tics={[0.6, T.jaguares, T.crias]}
  />
);
