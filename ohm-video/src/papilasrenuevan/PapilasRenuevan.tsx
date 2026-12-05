import narracion from "../../guion/papilasrenuevan/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Lenguaquem,
  E1Papilasdan,
  E2Saboresapa,
  E3Celulasnue,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PAPILASRENUEVAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PapilasRenuevan: React.FC = () => (
  <Short
    carpeta="papilasrenuevan"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dias, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Lenguaquem", desde: T.dias, hasta: T.calor, render: (t0) => <E0Lenguaquem t0={t0} /> },
      { nombre: "E1Papilasdan", desde: T.calor, hasta: T.apagados, render: (t0) => <E1Papilasdan t0={t0} /> },
      { nombre: "E2Saboresapa", desde: T.apagados, hasta: T.yp, render: (t0) => <E2Saboresapa t0={t0} /> },
      { nombre: "E3Celulasnue", desde: T.yp, hasta: T.eso, render: (t0) => <E3Celulasnue t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["lengua quemada", T.dias, T.calor, C.purpleLight],
      ["papilas dañadas", T.calor, T.apagados, C.yellow],
      ["sabores apagados", T.apagados, T.yp, C.cyan],
      ["células nuevas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.aspera, T.receptores, T.curan, T.semanas]}
  />
);
