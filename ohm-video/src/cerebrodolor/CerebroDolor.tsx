import narracion from "../../guion/cerebrodolor/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Cirugiades,
  E1Sinsensore,
  E2Sepuedetoc,
  E3Lodealrede,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CEREBRODOLOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CerebroDolor: React.FC = () => (
  <Short
    carpeta="cerebrodolor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cirugias, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Cirugiades", desde: T.cirugias, hasta: T.procesa, render: (t0) => <E0Cirugiades t0={t0} /> },
      { nombre: "E1Sinsensore", desde: T.procesa, hasta: T.anestesiar, render: (t0) => <E1Sinsensore t0={t0} /> },
      { nombre: "E2Sepuedetoc", desde: T.anestesiar, hasta: T.yp, render: (t0) => <E2Sepuedetoc t0={t0} /> },
      { nombre: "E3Lodealrede", desde: T.yp, hasta: T.eso, render: (t0) => <E3Lodealrede t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["cirugía despierto", T.cirugias, T.procesa, C.purpleLight],
      ["sin sensores", T.procesa, T.anestesiar, C.yellow],
      ["se puede tocar", T.anestesiar, T.yp, C.cyan],
      ["lo de alrededor", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.despierto, T.dano, T.habla, T.musculos]}
  />
);
