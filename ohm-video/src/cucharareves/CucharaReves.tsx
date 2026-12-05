import narracion from "../../guion/cucharareves/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Cabezaabaj,
  E1Espejoconc,
  E2Secruzan,
  E3Elotrolado,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CUCHARAREVES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CucharaReves: React.FC = () => (
  <Short
    carpeta="cucharareves"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dentro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Cabezaabaj", desde: T.dentro, hasta: T.concavo, render: (t0) => <E0Cabezaabaj t0={t0} /> },
      { nombre: "E1Espejoconc", desde: T.concavo, hasta: T.cruce, render: (t0) => <E1Espejoconc t0={t0} /> },
      { nombre: "E2Secruzan", desde: T.cruce, hasta: T.yp, render: (t0) => <E2Secruzan t0={t0} /> },
      { nombre: "E3Elotrolado", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elotrolado t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["cabeza abajo", T.dentro, T.concavo, C.purpleLight],
      ["espejo cóncavo", T.concavo, T.cruce, C.yellow],
      ["se cruzan", T.cruce, T.yp, C.cyan],
      ["el otro lado", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.abajo, T.foco, T.centimetros, T.derecho]}
  />
);
