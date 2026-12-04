import narracion from "../../guion/marterojo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agua,
  Bucle,
  Cierre,
  Dentro,
  Gancho,
  Hierro,
  Polvo,
  T,
} from "./Escenas";

export const DURACION_MARTEROJO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MarteRojo: React.FC = () => (
  <Short
    carpeta="marterojo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.planeta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.planeta, hasta: T.suelo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hierro", desde: T.suelo, hasta: T.vientos, render: (t0) => <Hierro t0={t0} /> },
      { nombre: "Polvo", desde: T.vientos, hasta: T.estudio, render: (t0) => <Polvo t0={t0} /> },
      { nombre: "Agua", desde: T.estudio, hasta: T.yp, render: (t0) => <Agua t0={t0} /> },
      { nombre: "Dentro", desde: T.yp, hasta: T.eso, render: (t0) => <Dentro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["cubierto de óxido", T.planeta, T.suelo, C.red],
      ["hierro oxidado", T.suelo, T.vientos, C.orange],
      ["polvo que lo tiñe todo", T.vientos, T.estudio, C.yellow],
      ["con agua líquida", T.estudio, T.yp, C.cyan],
      ["gris por dentro", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.clavo, T.oxido, T.caramelo, T.liquida, T.gris]}
  />
);
