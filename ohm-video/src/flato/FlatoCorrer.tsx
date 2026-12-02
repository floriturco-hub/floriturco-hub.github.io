import narracion from "../../guion/flato/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Causa,
  Cierre,
  Gancho,
  Peritoneo,
  Quitar,
  T,
} from "./Escenas";

export const DURACION_FLATO_CORRER_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FlatoCorrer: React.FC = () => (
  <Short
    carpeta="flato"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.corriendo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.corriendo, hasta: T.flato, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Causa", desde: T.flato, hasta: T.sabe, render: (t0) => <Causa t0={t0} /> },
      { nombre: "Peritoneo", desde: T.sabe, hasta: T.quitarlo2, render: (t0) => <Peritoneo t0={t0} /> },
      { nombre: "Quitar", desde: T.quitarlo2, hasta: T.eso, render: (t0) => <Quitar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Se irrita el peritoneo", T.roza, T.quitarlo2, C.cyan],
      ["Baja el ritmo y respira hondo", T.hondo, T.eso, C.yellow],
    ]}
    tics={[0.6, T.punzada, T.roza]}
  />
);
