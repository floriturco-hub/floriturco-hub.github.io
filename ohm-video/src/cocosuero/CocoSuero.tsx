import narracion from "../../guion/cocosuero/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Aguaesteri,
  E1Dentrodelf,
  E2Noessuero,
  E3Enlaguerra,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_COCOSUERO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CocoSuero: React.FC = () => (
  <Short
    carpeta="cocosuero"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.verde, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Aguaesteri", desde: T.verde, hasta: T.forma, render: (t0) => <E0Aguaesteri t0={t0} /> },
      { nombre: "E1Dentrodelf", desde: T.forma, hasta: T.potasio, render: (t0) => <E1Dentrodelf t0={t0} /> },
      { nombre: "E2Noessuero", desde: T.potasio, hasta: T.yp, render: (t0) => <E2Noessuero t0={t0} /> },
      { nombre: "E3Enlaguerra", desde: T.yp, hasta: T.eso, render: (t0) => <E3Enlaguerra t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["agua estéril", T.verde, T.forma, C.purpleLight],
      ["dentro del fruto", T.forma, T.potasio, C.yellow],
      ["no es suero", T.potasio, T.yp, C.cyan],
      ["en la guerra", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.esteril, T.bacterias, T.peligroso, T.vida]}
  />
);
