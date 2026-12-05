import narracion from "../../guion/dientesleche/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Veintedien,
  E1Unabocapeq,
  E2Laraiz,
  E3Celulasmad,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_DIENTESLECHE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DientesLeche: React.FC = () => (
  <Short
    carpeta="dientesleche"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ninos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Veintedien", desde: T.ninos, hasta: T.mandibula, render: (t0) => <E0Veintedien t0={t0} /> },
      { nombre: "E1Unabocapeq", desde: T.mandibula, hasta: T.raiz, render: (t0) => <E1Unabocapeq t0={t0} /> },
      { nombre: "E2Laraiz", desde: T.raiz, hasta: T.yp, render: (t0) => <E2Laraiz t0={t0} /> },
      { nombre: "E3Celulasmad", desde: T.yp, hasta: T.eso, render: (t0) => <E3Celulasmad t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["veinte dientes", T.ninos, T.mandibula, C.purpleLight],
      ["una boca pequeña", T.mandibula, T.raiz, C.yellow],
      ["la raíz", T.raiz, T.yp, C.cyan],
      ["células madre", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.grandes, T.empuja, T.treinta, T.reparar]}
  />
);
