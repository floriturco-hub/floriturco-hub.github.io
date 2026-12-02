import narracion from "../../guion/ajolote/narracion.json";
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
  Hormona,
  Metamorfosis,
  Nunca,
  Regenera,
  Xochimilco,
  T,
} from "./Escenas";

export const DURACION_AJOLOTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Ajolote: React.FC = () => (
  <Short
    carpeta="ajolote"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mexicano, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mexicano, hasta: T.salamandra, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Xochimilco", desde: T.salamandra, hasta: T.larvas, render: (t0) => <Xochimilco t0={t0} /> },
      { nombre: "Metamorfosis", desde: T.larvas, hasta: T.nunca, render: (t0) => <Metamorfosis t0={t0} /> },
      { nombre: "Nunca", desde: T.nunca, hasta: T.hormona, render: (t0) => <Nunca t0={t0} /> },
      { nombre: "Hormona", desde: T.hormona, hasta: T.regenera2, render: (t0) => <Hormona t0={t0} /> },
      { nombre: "Regenera", desde: T.regenera2, hasta: T.eso, render: (t0) => <Regenera t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Se queda como larva toda la vida", T.reproduce, T.hormona, C.purpleLight],
      ["Regenera sin cicatriz", T.cicatriz, T.eso, C.yellow],
    ]}
    tics={[0.6, T.xochimilco, T.cicatriz]}
  />
);
