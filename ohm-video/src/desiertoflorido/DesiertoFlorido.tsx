import narracion from "../../guion/desiertoflorido/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cada,
  Cierre,
  Florece,
  Gancho,
  Semillas,
  T,
} from "./Escenas";

export const DURACION_DESIERTOFLORIDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DesiertoFlorido: React.FC = () => (
  <Short
    carpeta="desiertoflorido"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.atacama, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.atacama, hasta: T.arena, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Semillas", desde: T.arena, hasta: T.doscientas, render: (t0) => <Semillas t0={t0} /> },
      { nombre: "Florece", desde: T.doscientas, hasta: T.cada2, render: (t0) => <Florece t0={t0} /> },
      { nombre: "Cada", desde: T.cada2, hasta: T.eso, render: (t0) => <Cada t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Semillas que esperan años", T.esperar2, T.cada2, C.yellow],
      ["Llega con El Niño", T.nino, T.eso, C.cyan],
    ]}
    tics={[0.6, T.momento, T.brotan]}
  />
);
