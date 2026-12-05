import narracion from "../../guion/vasossangre/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unaredesco,
  E1Ramasyrama,
  E2Enfila,
  E3Lavueltaal,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_VASOSSANGRE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VasosSangre: React.FC = () => (
  <Short
    carpeta="vasossangre"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.capilares, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unaredesco", desde: T.capilares, hasta: T.arterias, render: (t0) => <E0Unaredesco t0={t0} /> },
      { nombre: "E1Ramasyrama", desde: T.arterias, hasta: T.globulos, render: (t0) => <E1Ramasyrama t0={t0} /> },
      { nombre: "E2Enfila", desde: T.globulos, hasta: T.yp, render: (t0) => <E2Enfila t0={t0} /> },
      { nombre: "E3Lavueltaal", desde: T.yp, hasta: T.eso, render: (t0) => <E3Lavueltaal t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una red escondida", T.capilares, T.arterias, C.purpleLight],
      ["ramas y ramas", T.arterias, T.globulos, C.yellow],
      ["en fila", T.globulos, T.yp, C.cyan],
      ["la vuelta al mundo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.rincon, T.pelo, T.minuto, T.tierra]}
  />
);
