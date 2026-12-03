import narracion from "../../guion/coheteecuador/narracion.json";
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
  Empujon,
  Gancho,
  Giro,
  Kuru,
  Satelites,
  T,
} from "./Escenas";

export const DURACION_COHETEECUADOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CoheteEcuador: React.FC = () => (
  <Short
    carpeta="coheteecuador"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cohetes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cohetes, hasta: T.tierra, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Giro", desde: T.tierra, hasta: T.despega, render: (t0) => <Giro t0={t0} /> },
      { nombre: "Empujon", desde: T.despega, hasta: T.ademas, render: (t0) => <Empujon t0={t0} /> },
      { nombre: "Satelites", desde: T.ademas, hasta: T.yp, render: (t0) => <Satelites t0={t0} /> },
      { nombre: "Kuru", desde: T.yp, hasta: T.eso, render: (t0) => <Kuru t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La Tierra gira más rápido en el ecuador", T.superficie, T.despega, C.yellow],
      ["Empujón gratis hacia el este", T.empujon, T.ademas, C.cyan],
    ]}
    tics={[0.6, T.mil, T.kuru]}
  />
);
