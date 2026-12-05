import narracion from "../../guion/murcielagocolgado/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Cabezaabaj,
  E1Nodespegan,
  E2Sinesfuerz,
  E3Cierreauto,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MURCIELAGOCOLGADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MurcielagoColgado: React.FC = () => (
  <Short
    carpeta="murcielagocolgado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.colgados, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Cabezaabaj", desde: T.colgados, hasta: T.alas, render: (t0) => <E0Cabezaabaj t0={t0} /> },
      { nombre: "E1Nodespegan", desde: T.alas, hasta: T.cuevas, render: (t0) => <E1Nodespegan t0={t0} /> },
      { nombre: "E2Sinesfuerz", desde: T.cuevas, hasta: T.yp, render: (t0) => <E2Sinesfuerz t0={t0} /> },
      { nombre: "E3Cierreauto", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cierreauto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["cabeza abajo", T.colgados, T.alas, C.purpleLight],
      ["no despegan", T.alas, T.cuevas, C.yellow],
      ["sin esfuerzo", T.cuevas, T.yp, C.cyan],
      ["cierre automático", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.patas, T.caer, T.tendones, T.morir]}
  />
);
