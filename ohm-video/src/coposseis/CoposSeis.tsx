import narracion from "../../guion/coposseis/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bentley,
  Bucle,
  Cierre,
  Crece,
  Gancho,
  Hexagono,
  T,
} from "./Escenas";

export const DURACION_COPOSSEIS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CoposSeis: React.FC = () => (
  <Short
    carpeta="coposseis"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.distinto, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.distinto, hasta: T.congelarse, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hexagono", desde: T.congelarse, hasta: T.esquinas, render: (t0) => <Hexagono t0={t0} /> },
      { nombre: "Crece", desde: T.esquinas, hasta: T.yp, render: (t0) => <Crece t0={t0} /> },
      { nombre: "Bentley", desde: T.yp, hasta: T.eso, render: (t0) => <Bentley t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Red hexagonal del hielo", T.hexagonal, T.esquinas, C.cyan],
      ["Mismas condiciones, brazos iguales", T.temperatura, T.camino, C.yellow],
    ]}
    tics={[0.6, T.hexagonal, T.bentley]}
  />
);
