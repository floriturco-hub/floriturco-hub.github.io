import narracion from "../../guion/torresviento/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agua,
  Brisa,
  Bucle,
  Cierre,
  Gancho,
  Sale,
  Yazd,
  T,
} from "./Escenas";

export const DURACION_TORRESVIENTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TorresViento: React.FC = () => (
  <Short
    carpeta="torresviento"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.desierto, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.desierto, hasta: T.llaman, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Brisa", desde: T.llaman, hasta: T.mismo, render: (t0) => <Brisa t0={t0} /> },
      { nombre: "Sale", desde: T.mismo, hasta: T.canales, render: (t0) => <Sale t0={t0} /> },
      { nombre: "Agua", desde: T.canales, hasta: T.yc, render: (t0) => <Agua t0={t0} /> },
      { nombre: "Yazd", desde: T.yc, hasta: T.eso, render: (t0) => <Yazd t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Entra brisa, sale aire caliente", T.escapa, T.canales, C.cyan],
      ["Sin electricidad", T.electricidad, T.yc, C.yellow],
    ]}
    tics={[0.6, T.empujan, T.yazd]}
  />
);
