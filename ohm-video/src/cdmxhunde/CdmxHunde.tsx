import narracion from "../../guion/cdmxhunde/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  AngelEsc,
  Bombeo,
  Bucle,
  Cierre,
  Gancho,
  Lago,
  T,
} from "./Escenas";

export const DURACION_CDMXHUNDE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CdmxHunde: React.FC = () => (
  <Short
    carpeta="cdmxhunde"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mexico, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mexico, hasta: T.lago, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lago", desde: T.lago, hasta: T.bombea, render: (t0) => <Lago t0={t0} /> },
      { nombre: "Bombeo", desde: T.bombea, hasta: T.yp, render: (t0) => <Bombeo t0={t0} /> },
      { nombre: "AngelEsc", desde: T.yp, hasta: T.eso, render: (t0) => <AngelEsc t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Arcilla llena de agua", T.arcilla, T.bombea, C.cyan],
      ["Sacan el agua: el suelo baja", T.encoge, T.yp, C.yellow],
    ]}
    tics={[0.6, T.cincuenta, T.catorce]}
  />
);
