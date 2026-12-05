import narracion from "../../guion/pezvolador/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sobrelasol,
  E1Lahuida,
  E2Planear,
  E3Cuarentase,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PEZVOLADOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PezVolador: React.FC = () => (
  <Short
    carpeta="pezvolador"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.agua, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sobrelasol", desde: T.agua, hasta: T.voladores, render: (t0) => <E0Sobrelasol t0={t0} /> },
      { nombre: "E1Lahuida", desde: T.voladores, hasta: T.aletas, render: (t0) => <E1Lahuida t0={t0} /> },
      { nombre: "E2Planear", desde: T.aletas, hasta: T.yp, render: (t0) => <E2Planear t0={t0} /> },
      { nombre: "E3Cuarentase", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cuarentase t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sobre las olas", T.agua, T.voladores, C.purpleLight],
      ["la huida", T.voladores, T.aletas, C.yellow],
      ["planear", T.aletas, T.yp, C.cyan],
      ["cuarenta segundos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.pajaros, T.sesenta, T.papel, T.cuarenta]}
  />
);
