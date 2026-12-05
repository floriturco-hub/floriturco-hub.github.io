import narracion from "../../guion/cablessubmarinos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Nosonsatel,
  E1Cablesdefi,
  E2Finoscomom,
  E3Lostiburon,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CABLESSUBMARINOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CablesSubmarinos: React.FC = () => (
  <Short
    carpeta="cablessubmarinos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.satelites, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Nosonsatel", desde: T.satelites, hasta: T.noventa, render: (t0) => <E0Nosonsatel t0={t0} /> },
      { nombre: "E1Cablesdefi", desde: T.noventa, hasta: T.manguera, render: (t0) => <E1Cablesdefi t0={t0} /> },
      { nombre: "E2Finoscomom", desde: T.manguera, hasta: T.yp, render: (t0) => <E2Finoscomom t0={t0} /> },
      { nombre: "E3Lostiburon", desde: T.yp, hasta: T.eso, render: (t0) => <E3Lostiburon t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no son satélites", T.satelites, T.noventa, C.purpleLight],
      ["cables de fibra", T.noventa, T.manguera, C.yellow],
      ["finos como manguera", T.manguera, T.yp, C.cyan],
      ["los tiburones", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.mar, T.veinticinco, T.luz, T.kevlar]}
  />
);
