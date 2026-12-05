import narracion from "../../guion/sentidosmas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Loscinco,
  E1Massentido,
  E2Pordentro,
  E3Propiocepc,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SENTIDOSMAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SentidosMas: React.FC = () => (
  <Short
    carpeta="sentidosmas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.olfato, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Loscinco", desde: T.olfato, hasta: T.equilibrio, render: (t0) => <E0Loscinco t0={t0} /> },
      { nombre: "E1Massentido", desde: T.equilibrio, hasta: T.interocepcion, render: (t0) => <E1Massentido t0={t0} /> },
      { nombre: "E2Pordentro", desde: T.interocepcion, hasta: T.yp, render: (t0) => <E2Pordentro t0={t0} /> },
      { nombre: "E3Propiocepc", desde: T.yp, hasta: T.eso, render: (t0) => <E3Propiocepc t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["los cinco", T.olfato, T.equilibrio, C.purpleLight],
      ["más sentidos", T.equilibrio, T.interocepcion, C.yellow],
      ["por dentro", T.interocepcion, T.yp, C.cyan],
      ["propiocepción", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.tacto, T.nocicepcion, T.veinte, T.articulaciones]}
  />
);
