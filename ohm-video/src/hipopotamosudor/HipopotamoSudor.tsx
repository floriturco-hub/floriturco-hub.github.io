import narracion from "../../guion/hipopotamosudor/narracion.json";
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
  Color,
  Gancho,
  Pigmentos,
  Proteccion,
  T,
} from "./Escenas";

export const DURACION_HIPOPOTAMOSUDOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HipopotamoSudor: React.FC = () => (
  <Short
    carpeta="hipopotamosudor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.piel, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.piel, hasta: T.sangre, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Color", desde: T.sangre, hasta: T.japoneses, render: (t0) => <Color t0={t0} /> },
      { nombre: "Pigmentos", desde: T.japoneses, hasta: T.yp, render: (t0) => <Pigmentos t0={t0} /> },
      { nombre: "Proteccion", desde: T.yp, hasta: T.eso, render: (t0) => <Proteccion t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ni sangre ni sudor", T.sangre, T.japoneses, C.red],
      ["Protector solar", T.yp, T.eso, C.orange],
    ]}
    tics={[0.6, T.rojo, T.ultravioleta]}
  />
);
