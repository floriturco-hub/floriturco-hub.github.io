import narracion from "../../guion/wifinombre/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Fidelidad,
  E1Nada,
  E2Hifi,
  E3Elnombrete,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_WIFINOMBRE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const WifiNombre: React.FC = () => (
  <Short
    carpeta="wifinombre"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.gente, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Fidelidad", desde: T.gente, hasta: T.realidad, render: (t0) => <E0Fidelidad t0={t0} /> },
      { nombre: "E1Nada", desde: T.realidad, hasta: T.propuso, render: (t0) => <E1Nada t0={t0} /> },
      { nombre: "E2Hifi", desde: T.propuso, hasta: T.yp, render: (t0) => <E2Hifi t0={t0} /> },
      { nombre: "E3Elnombrete", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elnombrete t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["fidelidad", T.gente, T.realidad, C.purpleLight],
      ["nada", T.realidad, T.propuso, C.yellow],
      ["hi-fi", T.propuso, T.yp, C.cyan],
      ["el nombre técnico", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.fidelidad, T.pegadizo, T.mito, T.ocho]}
  />
);
