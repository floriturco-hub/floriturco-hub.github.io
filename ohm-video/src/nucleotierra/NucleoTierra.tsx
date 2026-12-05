import narracion from "../../guion/nucleotierra/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Comoelsol,
  E1Calororigi,
  E2Radiactivi,
  E3Elescudo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_NUCLEOTIERRA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NucleoTierra: React.FC = () => (
  <Short
    carpeta="nucleotierra"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nucleo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Comoelsol", desde: T.nucleo, hasta: T.formo, render: (t0) => <E0Comoelsol t0={t0} /> },
      { nombre: "E1Calororigi", desde: T.formo, hasta: T.radiactivos, render: (t0) => <E1Calororigi t0={t0} /> },
      { nombre: "E2Radiactivi", desde: T.radiactivos, hasta: T.yp, render: (t0) => <E2Radiactivi t0={t0} /> },
      { nombre: "E3Elescudo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elescudo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["como el Sol", T.nucleo, T.formo, C.purpleLight],
      ["calor original", T.formo, T.radiactivos, C.yellow],
      ["radiactividad", T.radiactivos, T.yp, C.cyan],
      ["el escudo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.quinientos, T.conductor, T.liberan, T.atmosfera]}
  />
);
