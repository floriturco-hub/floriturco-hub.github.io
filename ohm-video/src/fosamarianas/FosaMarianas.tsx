import narracion from "../../guion/fosamarianas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Oncekilome,
  E1Lasmariana,
  E2Hayvida,
  E3Plastico,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_FOSAMARIANAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FosaMarianas: React.FC = () => (
  <Short
    carpeta="fosamarianas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.guam, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Oncekilome", desde: T.guam, hasta: T.marianas, render: (t0) => <E0Oncekilome t0={t0} /> },
      { nombre: "E1Lasmariana", desde: T.marianas, hasta: T.caracol, render: (t0) => <E1Lasmariana t0={t0} /> },
      { nombre: "E2Hayvida", desde: T.caracol, hasta: T.yp, render: (t0) => <E2Hayvida t0={t0} /> },
      { nombre: "E3Plastico", desde: T.yp, hasta: T.eso, render: (t0) => <E3Plastico t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["once kilómetros", T.guam, T.marianas, C.purpleLight],
      ["las Marianas", T.marianas, T.caracol, C.yellow],
      ["hay vida", T.caracol, T.yp, C.cyan],
      ["plástico", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.once, T.elefante, T.sesenta, T.fondo]}
  />
);
