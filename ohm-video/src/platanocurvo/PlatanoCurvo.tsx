import narracion from "../../guion/platanocurvo/narracion.json";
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
  Clones,
  Curva,
  Gancho,
  Selva,
  T,
} from "./Escenas";

export const DURACION_PLATANOCURVO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PlatanoCurvo: React.FC = () => (
  <Short
    carpeta="platanocurvo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.fruta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.fruta, hasta: T.racimos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Curva", desde: T.racimos, hasta: T.selva, render: (t0) => <Curva t0={t0} /> },
      { nombre: "Selva", desde: T.selva, hasta: T.yp, render: (t0) => <Selva t0={t0} /> },
      { nombre: "Clones", desde: T.yp, hasta: T.eso, render: (t0) => <Clones t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Contra la gravedad", T.gravedad, T.selva, C.yellow],
      ["Clones Cavendish", T.cavendish, T.eso, C.cyan],
    ]}
    tics={[0.6, T.dobla, T.clones]}
  />
);
