import narracion from "../../guion/caida10km/narracion.json";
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
  Gancho,
  Ladera,
  Recuerdo,
  Terminal,
  Vesna,
  T,
} from "./Escenas";

export const DURACION_CAIDA10KM_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Caida10km: React.FC = () => (
  <Short
    carpeta="caida10km"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.azafata, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.azafata, hasta: T.vesna, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Vesna", desde: T.vesna, hasta: T.acelerar, render: (t0) => <Vesna t0={t0} /> },
      { nombre: "Terminal", desde: T.acelerar, hasta: T.salvo, render: (t0) => <Terminal t0={t0} /> },
      { nombre: "Ladera", desde: T.salvo, hasta: T.yp, render: (t0) => <Ladera t0={t0} /> },
      { nombre: "Recuerdo", desde: T.yp, hasta: T.eso, render: (t0) => <Recuerdo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Velocidad terminal", T.acelerar, T.salvo, C.cyan],
      ["Ladera nevada", T.fuselaje, T.yp, C.yellow],
    ]}
    tics={[0.6, T.partio, T.arboles]}
  />
);
