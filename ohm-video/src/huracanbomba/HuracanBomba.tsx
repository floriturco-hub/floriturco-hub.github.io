import narracion from "../../guion/huracanbomba/narracion.json";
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
  Energia,
  Gancho,
  Lluvia,
  Sigue,
  Tamano,
  T,
} from "./Escenas";

export const DURACION_HURACAN_BOMBA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const HuracanBomba: React.FC = () => (
  <Short
    carpeta="huracanbomba"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pregunta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.pregunta, hasta: T.problema, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tamano", desde: T.problema, hasta: T.probable, render: (t0) => <Tamano t0={t0} /> },
      { nombre: "Sigue", desde: T.probable, hasta: T.vientos, render: (t0) => <Sigue t0={t0} /> },
      { nombre: "Lluvia", desde: T.vientos, hasta: T.energia2, render: (t0) => <Lluvia t0={t0} /> },
      { nombre: "Energia", desde: T.energia2, hasta: T.eso, render: (t0) => <Energia t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Para un huracán, la bomba es diminuta", T.pequena, T.probable, C.orange],
      ["1 bomba nuclear cada 20 minutos", T.veinte, T.eso, C.orange],
    ]}
    tics={[0.6, T.radiactiva, T.veinte]}
  />
);
