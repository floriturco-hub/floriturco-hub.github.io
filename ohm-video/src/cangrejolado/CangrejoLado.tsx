import narracion from "../../guion/cangrejolado/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Haciauncos,
  E1Bisagras,
  E2Masrapido,
  E3Elsoldado,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CANGREJOLADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CangrejoLado: React.FC = () => (
  <Short
    carpeta="cangrejolado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.huir, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Haciauncos", desde: T.huir, hasta: T.patas, render: (t0) => <E0Haciauncos t0={t0} /> },
      { nombre: "E1Bisagras", desde: T.patas, hasta: T.crucen, render: (t0) => <E1Bisagras t0={t0} /> },
      { nombre: "E2Masrapido", desde: T.crucen, hasta: T.yp, render: (t0) => <E2Masrapido t0={t0} /> },
      { nombre: "E3Elsoldado", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elsoldado t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["hacia un costado", T.huir, T.patas, C.purpleLight],
      ["bisagras", T.patas, T.crucen, C.yellow],
      ["más rápido", T.crucen, T.yp, C.cyan],
      ["el soldado", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.costado, T.torpe, T.rapido, T.delante]}
  />
);
