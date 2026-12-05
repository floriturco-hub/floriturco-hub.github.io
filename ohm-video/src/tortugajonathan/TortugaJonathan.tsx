import narracion from "../../guion/tortugajonathan/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unaislaper,
  E1Jonathan,
  E2Vidalenta,
  E3Sutarta,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TORTUGAJONATHAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TortugaJonathan: React.FC = () => (
  <Short
    carpeta="tortugajonathan"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.atlantico, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unaislaper", desde: T.atlantico, hasta: T.jonathan, render: (t0) => <E0Unaislaper t0={t0} /> },
      { nombre: "E1Jonathan", desde: T.jonathan, hasta: T.metabolismo, render: (t0) => <E1Jonathan t0={t0} /> },
      { nombre: "E2Vidalenta", desde: T.metabolismo, hasta: T.yp, render: (t0) => <E2Vidalenta t0={t0} /> },
      { nombre: "E3Sutarta", desde: T.yp, hasta: T.eso, render: (t0) => <E3Sutarta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una isla perdida", T.atlantico, T.jonathan, C.purpleLight],
      ["Jonathan", T.jonathan, T.metabolismo, C.yellow],
      ["vida lenta", T.metabolismo, T.yp, C.cyan],
      ["su tarta", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.bombilla, T.noventa, T.mano, T.verduras]}
  />
);
