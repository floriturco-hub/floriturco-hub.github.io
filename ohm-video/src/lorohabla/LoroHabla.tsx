import narracion from "../../guion/lorohabla/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Alex,
  Bucle,
  Cerebro,
  Cierre,
  Gancho,
  Siringe,
  T,
} from "./Escenas";

export const DURACION_LOROHABLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LoroHabla: React.FC = () => (
  <Short
    carpeta="lorohabla"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.imitan, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.imitan, hasta: T.cuerdas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Siringe", desde: T.cuerdas, hasta: T.cerebro, render: (t0) => <Siringe t0={t0} /> },
      { nombre: "Cerebro", desde: T.cerebro, hasta: T.yp, render: (t0) => <Cerebro t0={t0} /> },
      { nombre: "Alex", desde: T.yp, hasta: T.eso, render: (t0) => <Alex t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["imitadores", T.imitan, T.cuerdas, C.yellow],
      ["sin cuerdas vocales", T.cuerdas, T.cerebro, C.cyan],
      ["un cerebro preparado", T.cerebro, T.yp, C.purple],
      ["Alex, el loro gris", T.yp, T.eso, C.orange],
    ]}
    tics={[0.6, T.telefono, T.siringe, T.extra, T.cien]}
  />
);
