import narracion from "../../guion/grasarespiras/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Nosederrit,
  E1Hayquesaca,
  E2Sesigueela,
  E3Salerespir,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_GRASARESPIRAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GrasaRespiras: React.FC = () => (
  <Short
    carpeta="grasarespiras"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.adelgazas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Nosederrit", desde: T.adelgazas, hasta: T.celulas, render: (t0) => <E0Nosederrit t0={t0} /> },
      { nombre: "E1Hayquesaca", desde: T.celulas, hasta: T.catorce, render: (t0) => <E1Hayquesaca t0={t0} /> },
      { nombre: "E2Sesigueela", desde: T.catorce, hasta: T.yp, render: (t0) => <E2Sesigueela t0={t0} /> },
      { nombre: "E3Salerespir", desde: T.yp, hasta: T.eso, render: (t0) => <E3Salerespir t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no se derrite", T.adelgazas, T.celulas, C.purpleLight],
      ["hay que sacarla", T.celulas, T.catorce, C.yellow],
      ["se sigue el átomo", T.catorce, T.yp, C.cyan],
      ["sale respirando", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.derrite, T.salir, T.orina, T.exhalas]}
  />
);
