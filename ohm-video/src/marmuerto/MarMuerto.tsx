import narracion from "../../guion/marmuerto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Comocolcho,
  E1Notienesal,
  E234desal,
  E3Seestaseca,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MARMUERTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MarMuerto: React.FC = () => (
  <Short
    carpeta="marmuerto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tumbas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Comocolcho", desde: T.tumbas, hasta: T.israel, render: (t0) => <E0Comocolcho t0={t0} /> },
      { nombre: "E1Notienesal", desde: T.israel, hasta: T.treinta, render: (t0) => <E1Notienesal t0={t0} /> },
      { nombre: "E234desal", desde: T.treinta, hasta: T.yp, render: (t0) => <E234desal t0={t0} /> },
      { nombre: "E3Seestaseca", desde: T.yp, hasta: T.eso, render: (t0) => <E3Seestaseca t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["como colchoneta", T.tumbas, T.israel, C.purpleLight],
      ["no tiene salida", T.israel, T.treinta, C.yellow],
      ["34 % de sal", T.treinta, T.yp, C.cyan],
      ["se está secando", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.colchoneta, T.evapora, T.arriba, T.llega]}
  />
);
