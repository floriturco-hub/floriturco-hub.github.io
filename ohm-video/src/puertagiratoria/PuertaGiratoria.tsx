import narracion from "../../guion/puertagiratoria/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Soloelegan,
  E1Efectochim,
  E2Esclusadea,
  E3Elestudiod,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PUERTAGIRATORIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PuertaGiratoria: React.FC = () => (
  <Short
    carpeta="puertagiratoria"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.elegante, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Soloelegan", desde: T.elegante, hasta: T.rascacielos, render: (t0) => <E0Soloelegan t0={t0} /> },
      { nombre: "E1Efectochim", desde: T.rascacielos, hasta: T.abierta, render: (t0) => <E1Efectochim t0={t0} /> },
      { nombre: "E2Esclusadea", desde: T.abierta, hasta: T.yp, render: (t0) => <E2Esclusadea t0={t0} /> },
      { nombre: "E3Elestudiod", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elestudiod t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["solo elegantes", T.elegante, T.rascacielos, C.purpleLight],
      ["efecto chimenea", T.rascacielos, T.abierta, C.yellow],
      ["esclusa de aire", T.abierta, T.yp, C.cyan],
      ["el estudio del MIT", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.trabajo, T.rafaga, T.ruido, T.catorce]}
  />
);
