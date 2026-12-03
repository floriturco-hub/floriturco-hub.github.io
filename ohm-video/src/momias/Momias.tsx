import narracion from "../../guion/momias/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bacteria,
  Bucle,
  Chinchorro,
  Cierre,
  Gancho,
  Natron,
  SinAgua,
  T,
} from "./Escenas";

export const DURACION_MOMIAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Momias: React.FC = () => (
  <Short
    carpeta="momias"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.egipcios, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.egipcios, hasta: T.bacterias, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Bacteria", desde: T.bacterias, hasta: T.organos, render: (t0) => <Bacteria t0={t0} /> },
      { nombre: "Natron", desde: T.organos, hasta: T.nada, render: (t0) => <Natron t0={t0} /> },
      { nombre: "SinAgua", desde: T.nada, hasta: T.yp, render: (t0) => <SinAgua t0={t0} /> },
      { nombre: "Chinchorro", desde: T.yp, hasta: T.eso, render: (t0) => <Chinchorro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Las bacterias necesitan agua", T.agua, T.organos, C.cyan],
      ["La sal seca el cuerpo", T.natron, T.nada, C.yellow],
    ]}
    tics={[0.6, T.cuarenta, T.dos]}
  />
);
