import narracion from "../../guion/martefobos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Doslunas,
  E1Demasiadoc,
  E2Cadavezmas,
  E3Unanillo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MARTEFOBOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MarteFobos: React.FC = () => (
  <Short
    carpeta="martefobos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.papas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Doslunas", desde: T.papas, hasta: T.seis, render: (t0) => <E0Doslunas t0={t0} /> },
      { nombre: "E1Demasiadoc", desde: T.seis, hasta: T.frena, render: (t0) => <E1Demasiadoc t0={t0} /> },
      { nombre: "E2Cadavezmas", desde: T.frena, hasta: T.yp, render: (t0) => <E2Cadavezmas t0={t0} /> },
      { nombre: "E3Unanillo", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unanillo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["dos lunas", T.papas, T.seis, C.purpleLight],
      ["demasiado cerca", T.seis, T.frena, C.yellow],
      ["cada vez más cerca", T.frena, T.yp, C.cyan],
      ["un anillo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.deimos, T.gravedad, T.aleja, T.anillo]}
  />
);
