import narracion from "../../guion/mamutpiramides/narracion.json";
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
  Fechas,
  Final,
  Gancho,
  Wrangel,
  T,
} from "./Escenas";

export const DURACION_MAMUTPIRAMIDES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MamutPiramides: React.FC = () => (
  <Short
    carpeta="mamutpiramides"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.egipcios, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.egipcios, hasta: T.extinguieron, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Wrangel", desde: T.extinguieron, hasta: T.humanos, render: (t0) => <Wrangel t0={t0} /> },
      { nombre: "Fechas", desde: T.humanos, hasta: T.yp, render: (t0) => <Fechas t0={t0} /> },
      { nombre: "Final", desde: T.yp, hasta: T.eso, render: (t0) => <Final t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Isla de Wrangel", T.wrangel, T.humanos, C.cyan],
      ["4000 vs 4500 años", T.cuatro, T.yp, C.yellow],
    ]}
    tics={[0.6, T.wrangel, T.termino, T.repentino]}
  />
);
