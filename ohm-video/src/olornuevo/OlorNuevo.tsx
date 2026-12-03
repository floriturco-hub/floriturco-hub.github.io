import narracion from "../../guion/olornuevo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Acumula,
  Bucle,
  China,
  Cierre,
  Fuentes,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_OLORNUEVO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OlorNuevo: React.FC = () => (
  <Short
    carpeta="olornuevo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ese, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ese, hasta: T.plasticos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Fuentes", desde: T.plasticos, hasta: T.cerrado, render: (t0) => <Fuentes t0={t0} /> },
      { nombre: "Acumula", desde: T.cerrado, hasta: T.yq, render: (t0) => <Acumula t0={t0} /> },
      { nombre: "China", desde: T.yq, hasta: T.eso, render: (t0) => <China t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["COV: moléculas que se evaporan", T.aroma, T.semanas, C.yellow],
      ["En China lo eliminan", T.eliminarlo, T.eso, C.cyan],
    ]}
    tics={[0.6, T.compuestos, T.rechazan]}
  />
);
