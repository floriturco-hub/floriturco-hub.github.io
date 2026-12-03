import narracion from "../../guion/teclasfj/narracion.json";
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
  Cinco,
  Gancho,
  Mecanografia,
  Tacto,
  T,
} from "./Escenas";

export const DURACION_TECLASFJ_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TeclasFJ: React.FC = () => (
  <Short
    carpeta="teclasfj"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mira, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mira, hasta: T.sirven, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mecanografia", desde: T.sirven, hasta: T.alcanza, render: (t0) => <Mecanografia t0={t0} /> },
      { nombre: "Tacto", desde: T.alcanza, hasta: T.yp, render: (t0) => <Tacto t0={t0} /> },
      { nombre: "Cinco", desde: T.yp, hasta: T.eso, render: (t0) => <Cinco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Posición base", T.mecanografia, T.alcanza, C.yellow],
      ["Solo con el tacto", T.tacto, T.yp, C.cyan],
    ]}
    tics={[0.6, T.raya, T.indices, T.cinco]}
  />
);
