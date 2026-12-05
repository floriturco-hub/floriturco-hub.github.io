import narracion from "../../guion/coxiscola/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unhuesito,
  E1Elcoxis,
  E2Ungen,
  E3Losbebes,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_COXISCOLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CoxisCola: React.FC = () => (
  <Short
    carpeta="coxiscola"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.columna, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unhuesito", desde: T.columna, hasta: T.coxis, render: (t0) => <E0Unhuesito t0={t0} /> },
      { nombre: "E1Elcoxis", desde: T.coxis, hasta: T.veinticuatro, render: (t0) => <E1Elcoxis t0={t0} /> },
      { nombre: "E2Ungen", desde: T.veinticuatro, hasta: T.yp, render: (t0) => <E2Ungen t0={t0} /> },
      { nombre: "E3Losbebes", desde: T.yp, hasta: T.eso, render: (t0) => <E3Losbebes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un huesito", T.columna, T.coxis, C.purpleLight],
      ["el coxis", T.coxis, T.veinticuatro, C.yellow],
      ["un gen", T.veinticuatro, T.yp, C.cyan],
      ["los bebés", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.huesito, T.embriones, T.sentarte, T.facilmente]}
  />
);
