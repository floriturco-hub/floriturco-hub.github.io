import narracion from "../../guion/cosquillassolo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Gancho,
  Prediccion,
  Robot,
  Sorpresa,
  T,
} from "./Escenas";

export const DURACION_COSQUILLASSOLO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CosquillasSolo: React.FC = () => (
  <Short
    carpeta="cosquillassolo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dedos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dedos, hasta: T.cerebelo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Prediccion", desde: T.cerebelo, hasta: T.ropa, render: (t0) => <Prediccion t0={t0} /> },
      { nombre: "Sorpresa", desde: T.ropa, hasta: T.yp, render: (t0) => <Sorpresa t0={t0} /> },
      { nombre: "Robot", desde: T.yp, hasta: T.eso, render: (t0) => <Robot t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Predicción del cerebelo", T.mueves, T.ropa, C.cyan],
      ["Retraso: vuelve la sorpresa", T.retraso, T.eso, C.yellow],
    ]}
    tics={[0.6, T.apaga, T.volvian]}
  />
);
