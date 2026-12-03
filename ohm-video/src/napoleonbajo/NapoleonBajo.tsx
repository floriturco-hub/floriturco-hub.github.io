import narracion from "../../guion/napoleonbajo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Altura,
  Bucle,
  Cierre,
  Error,
  Gancho,
  Mano,
  T,
} from "./Escenas";

export const DURACION_NAPOLEONBAJO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NapoleonBajo: React.FC = () => (
  <Short
    carpeta="napoleonbajo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.imagina, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.imagina, hasta: T.sesenta, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Altura", desde: T.sesenta, hasta: T.pulgadas, render: (t0) => <Altura t0={t0} /> },
      { nombre: "Error", desde: T.pulgadas, hasta: T.yp, render: (t0) => <Error t0={t0} /> },
      { nombre: "Mano", desde: T.yp, hasta: T.eso, render: (t0) => <Mano t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["1,69 m", T.sesenta, T.pulgadas, C.yellow],
      ["Pose de retrato", T.pose, T.eso, C.cyan],
    ]}
    tics={[0.6, T.caricaturas, T.pose]}
  />
);
