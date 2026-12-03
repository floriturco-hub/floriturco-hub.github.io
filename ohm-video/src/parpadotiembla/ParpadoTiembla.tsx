import narracion from "../../guion/parpadotiembla/narracion.json";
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
  Culpables,
  Gancho,
  Medico,
  Musculo,
  T,
} from "./Escenas";

export const DURACION_PARPADOTIEMBLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ParpadoTiembla: React.FC = () => (
  <Short
    carpeta="parpadotiembla"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.repente, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.repente, hasta: T.mioquimia, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Musculo", desde: T.mioquimia, hasta: T.culpables, render: (t0) => <Musculo t0={t0} /> },
      { nombre: "Culpables", desde: T.culpables, hasta: T.yp, render: (t0) => <Culpables t0={t0} /> },
      { nombre: "Medico", desde: T.yp, hasta: T.eso, render: (t0) => <Medico t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Mioquimia", T.mioquimia, T.culpables, C.yellow],
      ["Estrés, café, pantallas", T.culpables, T.yp, C.orange],
    ]}
    tics={[0.6, T.mioquimia, T.desaparece]}
  />
);
