import narracion from "../../guion/sacudidasueno/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cerebro,
  Cierre,
  Gancho,
  Monos,
  Nombre,
  T,
} from "./Escenas";

export const DURACION_SACUDIDASUENO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SacudidaSueno: React.FC = () => (
  <Short
    carpeta="sacudidasueno"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.durmiendo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.durmiendo, hasta: T.sacudida, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.sacudida, hasta: T.cerebro, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Cerebro", desde: T.cerebro, hasta: T.yp, render: (t0) => <Cerebro t0={t0} /> },
      { nombre: "Monos", desde: T.yp, hasta: T.eso, render: (t0) => <Monos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sacudida hípnica", T.sacudida, T.cerebro, C.yellow],
      ["Falsa caída", T.cerebro, T.yp, C.red],
    ]}
    tics={[0.6, T.sacudida, T.agarres]}
  />
);
