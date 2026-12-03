import narracion from "../../guion/tierraplanacolon/narracion.json";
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
  Esfera,
  Gancho,
  Irving,
  Tamano,
  T,
} from "./Escenas";

export const DURACION_TIERRAPLANACOLON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TierraPlanaColon: React.FC = () => (
  <Short
    carpeta="tierraplanacolon"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.contaron, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.contaron, hasta: T.culta, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Esfera", desde: T.culta, hasta: T.forma, render: (t0) => <Esfera t0={t0} /> },
      { nombre: "Tamano", desde: T.forma, hasta: T.yp, render: (t0) => <Tamano t0={t0} /> },
      { nombre: "Irving", desde: T.yp, hasta: T.eso, render: (t0) => <Irving t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ya sabían: esfera", T.culta, T.forma, C.cyan],
      ["Washington Irving", T.irving, T.eso, C.yellow],
    ]}
    tics={[0.6, T.sombras, T.irving]}
  />
);
