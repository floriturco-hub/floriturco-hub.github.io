import narracion from "../../guion/veneciapilotes/narracion.json";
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
  Encima,
  Gancho,
  Pudre,
  SinOxigeno,
  Tiempo,
  T,
} from "./Escenas";

export const DURACION_VENECIAPILOTES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VeneciaPilotes: React.FC = () => (
  <Short
    carpeta="veneciapilotes"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.troncos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.troncos, hasta: T.piedra, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Encima", desde: T.piedra, hasta: T.pudre, render: (t0) => <Encima t0={t0} /> },
      { nombre: "Pudre", desde: T.pudre, hasta: T.barro, render: (t0) => <Pudre t0={t0} /> },
      { nombre: "SinOxigeno", desde: T.barro, hasta: T.yp, render: (t0) => <SinOxigeno t0={t0} /> },
      { nombre: "Tiempo", desde: T.yp, hasta: T.eso, render: (t0) => <Tiempo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sin oxígeno, nada se los come", T.barro, T.minerales, C.cyan],
      ["Más de mil años", T.mil, T.eso, C.yellow],
    ]}
    tics={[0.6, T.minerales, T.millon]}
  />
);
