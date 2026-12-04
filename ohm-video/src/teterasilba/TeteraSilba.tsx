import narracion from "../../guion/teterasilba/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agudo,
  Bucle,
  Cambridge,
  Cierre,
  Gancho,
  Remolinos,
  Silbato,
  T,
} from "./Escenas";

export const DURACION_TETERASILBA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TeteraSilba: React.FC = () => (
  <Short
    carpeta="teterasilba"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cuando, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cuando, hasta: T.silbato, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Silbato", desde: T.silbato, hasta: T.cruzar, render: (t0) => <Silbato t0={t0} /> },
      { nombre: "Remolinos", desde: T.cruzar, hasta: T.cuanto, render: (t0) => <Remolinos t0={t0} /> },
      { nombre: "Agudo", desde: T.cuanto, hasta: T.yp, render: (t0) => <Agudo t0={t0} /> },
      { nombre: "Cambridge", desde: T.yp, hasta: T.eso, render: (t0) => <Cambridge t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["pita sola", T.cuando, T.silbato, C.cyan],
      ["dos agujeros", T.silbato, T.cruzar, C.yellow],
      ["remolinos que suenan", T.cruzar, T.cuanto, C.orange],
      ["más fuerte, más agudo", T.cuanto, T.yp, C.red],
      ["Cambridge 2013", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.pitar, T.chorro, T.enrosca, T.agudo, T.reducir]}
  />
);
