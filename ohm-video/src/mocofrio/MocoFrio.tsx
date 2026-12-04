import narracion from "../../guion/mocofrio/narracion.json";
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
  Exceso,
  Gancho,
  Nariz,
  Vapor,
  T,
} from "./Escenas";

export const DURACION_MOCOFRIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MocoFrio: React.FC = () => (
  <Short
    carpeta="mocofrio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sales, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.sales, hasta: T.calienta, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nariz", desde: T.calienta, hasta: T.seco, render: (t0) => <Nariz t0={t0} /> },
      { nombre: "Exceso", desde: T.seco, hasta: T.yp, render: (t0) => <Exceso t0={t0} /> },
      { nombre: "Vapor", desde: T.yp, hasta: T.eso, render: (t0) => <Vapor t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["gotea sin estar enfermo", T.sales, T.calienta, C.cyan],
      ["la nariz, un calefactor", T.calienta, T.seco, C.orange],
      ["trabaja de más", T.seco, T.yp, C.red],
      ["parte es solo agua", T.yp, T.eso, C.yellow],
    ]}
    tics={[0.6, T.gotear, T.pulmones, T.exceso, T.condensa]}
  />
);
