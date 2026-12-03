import narracion from "../../guion/tiburonarboles/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Antes,
  Bucle,
  Cierre,
  Cifras,
  Extinciones,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TIBURONARBOLES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TiburonArboles: React.FC = () => (
  <Short
    carpeta="tiburonarboles"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.nadaban, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.nadaban, hasta: T.escamas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cifras", desde: T.escamas, hasta: T.sesenta, render: (t0) => <Cifras t0={t0} /> },
      { nombre: "Antes", desde: T.sesenta, hasta: T.yp, render: (t0) => <Antes t0={t0} /> },
      { nombre: "Extinciones", desde: T.yp, hasta: T.eso, render: (t0) => <Extinciones t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["450 vs 385 millones", T.cuatrocientos, T.sesenta, C.cyan],
      ["Supervivientes", T.yp, T.eso, C.orange],
    ]}
    tics={[0.6, T.cuatrocientos, T.trescientos, T.acabo]}
  />
);
