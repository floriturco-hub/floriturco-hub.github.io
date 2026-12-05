import narracion from "../../guion/pajaritorechazo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Oleraahuma,
  E1Malolfato,
  E2Noabandona,
  E3Quehacer,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PAJARITORECHAZO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PajaritoRechazo: React.FC = () => (
  <Short
    carpeta="pajaritorechazo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cria, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Oleraahuma", desde: T.cria, hasta: T.olfato, render: (t0) => <E0Oleraahuma t0={t0} /> },
      { nombre: "E1Malolfato", desde: T.olfato, hasta: T.invertido, render: (t0) => <E1Malolfato t0={t0} /> },
      { nombre: "E2Noabandona", desde: T.invertido, hasta: T.yp, render: (t0) => <E2Noabandona t0={t0} /> },
      { nombre: "E3Quehacer", desde: T.yp, hasta: T.eso, render: (t0) => <E3Quehacer t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["olerá a humano", T.cria, T.olfato, C.purpleLight],
      ["mal olfato", T.olfato, T.invertido, C.yellow],
      ["no abandonan", T.invertido, T.yp, C.cyan],
      ["qué hacer", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.humano, T.sonido, T.peligro, T.vigilan]}
  />
);
