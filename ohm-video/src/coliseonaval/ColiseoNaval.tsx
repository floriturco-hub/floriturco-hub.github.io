import narracion from "../../guion/coliseonaval/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Batallasna,
  E1Elestreno,
  E2Ingenieria,
  E3Elhipogeo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_COLISEONAVAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ColiseoNaval: React.FC = () => (
  <Short
    carpeta="coliseonaval"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.textos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Batallasna", desde: T.textos, hasta: T.ochenta, render: (t0) => <E0Batallasna t0={t0} /> },
      { nombre: "E1Elestreno", desde: T.ochenta, hasta: T.canales, render: (t0) => <E1Elestreno t0={t0} /> },
      { nombre: "E2Ingenieria", desde: T.canales, hasta: T.yp, render: (t0) => <E2Ingenieria t0={t0} /> },
      { nombre: "E3Elhipogeo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elhipogeo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["batallas navales", T.textos, T.ochenta, C.purpleLight],
      ["el estreno", T.ochenta, T.canales, C.yellow],
      ["ingeniería", T.canales, T.yp, C.cyan],
      ["el hipogeo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.anfiteatro, T.toros, T.naumaquias, T.jaulas]}
  />
);
