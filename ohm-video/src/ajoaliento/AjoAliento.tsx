import narracion from "../../guion/ajoaliento/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Horasdespu,
  E1Compuestos,
  E2Viajaporla,
  E3Manzanayme,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_AJOALIENTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AjoAliento: React.FC = () => (
  <Short
    carpeta="ajoaliento"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.enjuague, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Horasdespu", desde: T.enjuague, hasta: T.azufre, render: (t0) => <E0Horasdespu t0={t0} /> },
      { nombre: "E1Compuestos", desde: T.azufre, hasta: T.sangre, render: (t0) => <E1Compuestos t0={t0} /> },
      { nombre: "E2Viajaporla", desde: T.sangre, hasta: T.yp, render: (t0) => <E2Viajaporla t0={t0} /> },
      { nombre: "E3Manzanayme", desde: T.yp, hasta: T.eso, render: (t0) => <E3Manzanayme t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["horas después", T.enjuague, T.azufre, C.purpleLight],
      ["compuestos de azufre", T.azufre, T.sangre, C.yellow],
      ["viaja por la sangre", T.sangre, T.yp, C.cyan],
      ["manzana y menta", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.horas, T.sulfuro, T.dentro, T.leche]}
  />
);
