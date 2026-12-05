import narracion from "../../guion/mapachelava/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Losumerge,
  E1Nolimpia,
  E2Sientemejo,
  E3Elquelava,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MAPACHELAVA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MapacheLava: React.FC = () => (
  <Short
    carpeta="mapachelava"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.frota, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Losumerge", desde: T.frota, hasta: T.limpiando, render: (t0) => <E0Losumerge t0={t0} /> },
      { nombre: "E1Nolimpia", desde: T.limpiando, hasta: T.mojarse, render: (t0) => <E1Nolimpia t0={t0} /> },
      { nombre: "E2Sientemejo", desde: T.mojarse, hasta: T.yp, render: (t0) => <E2Sientemejo t0={t0} /> },
      { nombre: "E3Elquelava", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elquelava t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["lo sumerge", T.frota, T.limpiando, C.purpleLight],
      ["no limpia", T.limpiando, T.mojarse, C.yellow],
      ["siente mejor", T.mojarse, T.yp, C.cyan],
      ["el que lava", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.sumerge, T.dedos, T.limpia, T.lava]}
  />
);
