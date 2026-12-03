import narracion from "../../guion/hormigazombi/narracion.json";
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
  Infeccion,
  Mordida,
  Tallo,
  T,
} from "./Escenas";

export const DURACION_HORMIGAZOMBI_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HormigaZombi: React.FC = () => (
  <Short
    carpeta="hormigazombi"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.selvas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.selvas, hasta: T.esporas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Infeccion", desde: T.esporas, hasta: T.morder, render: (t0) => <Infeccion t0={t0} /> },
      { nombre: "Mordida", desde: T.morder, hasta: T.tallo, render: (t0) => <Mordida t0={t0} /> },
      { nombre: "Tallo", desde: T.tallo, hasta: T.eso, render: (t0) => <Tallo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Hormiga controlada", T.obliga, T.muere, C.orange],
      ["Inspiró un videojuego", T.yp, T.eso, C.yellow],
    ]}
    tics={[0.6, T.controla, T.morder, T.suelta]}
  />
);
