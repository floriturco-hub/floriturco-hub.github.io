import narracion from "../../guion/pueblosblancos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cal,
  Cierre,
  Compara,
  Gancho,
  Refleja,
  Techo,
  T,
} from "./Escenas";

export const DURACION_PUEBLOSBLANCOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PueblosBlancos: React.FC = () => (
  <Short
    carpeta="pueblosblancos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.espana, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.espana, hasta: T.belleza, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Refleja", desde: T.belleza, hasta: T.oscuro, render: (t0) => <Refleja t0={t0} /> },
      { nombre: "Compara", desde: T.oscuro, hasta: T.ademas, render: (t0) => <Compara t0={t0} /> },
      { nombre: "Cal", desde: T.ademas, hasta: T.cuanto, render: (t0) => <Cal t0={t0} /> },
      { nombre: "Techo", desde: T.cuanto, hasta: T.eso, render: (t0) => <Techo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El blanco refleja la luz del sol", T.rebota, T.ademas, C.yellow],
      ["La cal también desinfecta", T.mata, T.cuanto, C.cyan],
    ]}
    tics={[0.6, T.refleja, T.veinte]}
  />
);
