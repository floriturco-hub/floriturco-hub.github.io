import narracion from "../../guion/llantanegra/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Blancas,
  Bucle,
  Cierre,
  Gancho,
  Humo,
  Negra,
  Refuerza,
  T,
} from "./Escenas";

export const DURACION_LLANTANEGRA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LlantaNegra: React.FC = () => (
  <Short
    carpeta="llantanegra"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.caucho, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.caucho, hasta: T.gastaban, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Humo", desde: T.gastaban, hasta: T.refuerza, render: (t0) => <Humo t0={t0} /> },
      { nombre: "Refuerza", desde: T.refuerza, hasta: T.llanta, render: (t0) => <Refuerza t0={t0} /> },
      { nombre: "Negra", desde: T.llanta, hasta: T.yp, render: (t0) => <Negra t0={t0} /> },
      { nombre: "Blancas", desde: T.yp, hasta: T.eso, render: (t0) => <Blancas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["caucho casi blanco", T.caucho, T.gastaban, C.grey],
      ["negro de humo", T.gastaban, T.refuerza, C.orange],
      ["refuerzo total", T.refuerza, T.llanta, C.yellow],
      ["humo negro, llanta negra", T.llanta, T.yp, C.grey],
      ["óxido de zinc", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.todas, T.negro, T.protege, T.llanta, T.zinc]}
  />
);
