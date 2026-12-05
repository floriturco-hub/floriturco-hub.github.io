import narracion from "../../guion/halconpicada/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Noeselguep,
  E1Enpicada,
  E2Preparado,
  E3Conos,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_HALCONPICADA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HalconPicada: React.FC = () => (
  <Short
    carpeta="halconpicada"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.guepardo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Noeselguep", desde: T.guepardo, hasta: T.peregrino, render: (t0) => <E0Noeselguep t0={t0} /> },
      { nombre: "E1Enpicada", desde: T.peregrino, hasta: T.membrana, render: (t0) => <E1Enpicada t0={t0} /> },
      { nombre: "E2Preparado", desde: T.membrana, hasta: T.yp, render: (t0) => <E2Preparado t0={t0} /> },
      { nombre: "E3Conos", desde: T.yp, hasta: T.eso, render: (t0) => <E3Conos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no es el guepardo", T.guepardo, T.peregrino, C.purpleLight],
      ["en picada", T.peregrino, T.membrana, C.yellow],
      ["preparado", T.membrana, T.yp, C.cyan],
      ["conos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cien, T.ochenta, T.garras, T.reaccion]}
  />
);
