import narracion from "../../guion/daltonismo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Rojoyverde,
  E1Cromosomax,
  E2Johndalton,
  E3Susojos,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_DALTONISMO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DaltonismoX: React.FC = () => (
  <Short
    carpeta="daltonismo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.doce, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Rojoyverde", desde: T.doce, hasta: T.genes, render: (t0) => <E0Rojoyverde t0={t0} /> },
      { nombre: "E1Cromosomax", desde: T.genes, hasta: T.mujeres, render: (t0) => <E1Cromosomax t0={t0} /> },
      { nombre: "E2Johndalton", desde: T.mujeres, hasta: T.yp, render: (t0) => <E2Johndalton t0={t0} /> },
      { nombre: "E3Susojos", desde: T.yp, hasta: T.eso, render: (t0) => <E3Susojos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["rojo y verde", T.doce, T.genes, C.purpleLight],
      ["cromosoma X", T.genes, T.mujeres, C.yellow],
      ["John Dalton", T.mujeres, T.yp, C.cyan],
      ["sus ojos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.mujer, T.repuesto, T.dalton, T.verde]}
  />
);
