import narracion from "../../guion/taconeshombres/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Soldadosyr,
  E1Jinetesper,
  E2Modadenobl,
  E3Taconesroj,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TACONESHOMBRES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TaconesHombres: React.FC = () => (
  <Short
    carpeta="taconeshombres"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.siglos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Soldadosyr", desde: T.siglos, hasta: T.jinetes, render: (t0) => <E0Soldadosyr t0={t0} /> },
      { nombre: "E1Jinetesper", desde: T.jinetes, hasta: T.embajadores, render: (t0) => <E1Jinetesper t0={t0} /> },
      { nombre: "E2Modadenobl", desde: T.embajadores, hasta: T.yp, render: (t0) => <E2Modadenobl t0={t0} /> },
      { nombre: "E3Taconesroj", desde: T.yp, hasta: T.eso, render: (t0) => <E3Taconesroj t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["soldados y reyes", T.siglos, T.jinetes, C.purpleLight],
      ["jinetes persas", T.jinetes, T.embajadores, C.yellow],
      ["moda de nobles", T.embajadores, T.yp, C.cyan],
      ["tacones rojos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.soldados, T.arco, T.mujeres, T.privilegio]}
  />
);
