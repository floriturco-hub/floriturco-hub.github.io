import narracion from "../../guion/tiburonnadar/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Nuncaquiet,
  E1Branquias,
  E2Ventilacio,
  E3Descansoen,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TIBURONNADAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TiburonNadar: React.FC = () => (
  <Short
    carpeta="tiburonnadar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.algunos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Nuncaquiet", desde: T.algunos, hasta: T.branquias, render: (t0) => <E0Nuncaquiet t0={t0} /> },
      { nombre: "E1Branquias", desde: T.branquias, hasta: T.blanco, render: (t0) => <E1Branquias t0={t0} /> },
      { nombre: "E2Ventilacio", desde: T.blanco, hasta: T.yp, render: (t0) => <E2Ventilacio t0={t0} /> },
      { nombre: "E3Descansoen", desde: T.yp, hasta: T.eso, render: (t0) => <E3Descansoen t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["nunca quietos", T.algunos, T.branquias, C.purpleLight],
      ["branquias", T.branquias, T.blanco, C.yellow],
      ["ventilación de choque", T.blanco, T.yp, C.cyan],
      ["descanso en marcha", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.quietos, T.bombean, T.nodriza, T.corrientes]}
  />
);
