import narracion from "../../guion/lenguaenrollar/narracion.json";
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
  Gemelos,
  Mendel,
  Retracto,
  T,
} from "./Escenas";

export const DURACION_LENGUAENROLLAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LenguaEnrollar: React.FC = () => (
  <Short
    carpeta="lenguaenrollar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.colegio, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.colegio, hasta: T.genetista, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mendel", desde: T.genetista, hasta: T.gemelos, render: (t0) => <Mendel t0={t0} /> },
      { nombre: "Gemelos", desde: T.gemelos, hasta: T.yp, render: (t0) => <Gemelos t0={t0} /> },
      { nombre: "Retracto", desde: T.yp, hasta: T.eso, render: (t0) => <Retracto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Gemelos distintos", T.gemelos, T.yp, C.red],
      ["Se retractó", T.mismo, T.eso, C.yellow],
    ]}
    tics={[0.6, T.otro, T.equivocado]}
  />
);
