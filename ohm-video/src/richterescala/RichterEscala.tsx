import narracion from "../../guion/richterescala/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ochoycuatr,
  E1Logaritmic,
  E2Elrecord,
  E3Energia,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_RICHTERESCALA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RichterEscala: React.FC = () => (
  <Short
    carpeta="richterescala"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ocho, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ochoycuatr", desde: T.ocho, hasta: T.richter, render: (t0) => <E0Ochoycuatr t0={t0} /> },
      { nombre: "E1Logaritmic", desde: T.richter, hasta: T.momento, render: (t0) => <E1Logaritmic t0={t0} /> },
      { nombre: "E2Elrecord", desde: T.momento, hasta: T.yp, render: (t0) => <E2Elrecord t0={t0} /> },
      { nombre: "E3Energia", desde: T.yp, hasta: T.eso, render: (t0) => <E3Energia t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ocho y cuatro", T.ocho, T.richter, C.purpleLight],
      ["logarítmica", T.richter, T.momento, C.yellow],
      ["el récord", T.momento, T.yp, C.cyan],
      ["energía", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cuatro, T.mil, T.cinco, T.treinta]}
  />
);
