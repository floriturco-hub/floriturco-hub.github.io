import narracion from "../../guion/volcanbasura/narracion.json";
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
  Destruye,
  Explosion,
  Flota,
  Gancho,
  Lagos,
  T,
} from "./Escenas";

export const DURACION_VOLCAN_BASURA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VolcanBasura: React.FC = () => (
  <Short
    carpeta="volcanbasura"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.perfecta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.perfecta, hasta: T.primero, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lagos", desde: T.primero, hasta: T.segundo, render: (t0) => <Lagos t0={t0} /> },
      { nombre: "Destruye", desde: T.segundo, hasta: T.ademas, render: (t0) => <Destruye t0={t0} /> },
      { nombre: "Flota", desde: T.ademas, hasta: T.haria2, render: (t0) => <Flota t0={t0} /> },
      { nombre: "Explosion", desde: T.haria2, hasta: T.eso, render: (t0) => <Explosion t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La lava no lo destruye todo", T.destruye, T.ademas, C.orange],
      ["Agua + lava: explosión de vapor", T.explosiones, T.eso, C.orange],
    ]}
    tics={[0.6, T.toxicos, T.explosiones]}
  />
);
