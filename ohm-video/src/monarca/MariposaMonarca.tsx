import narracion from "../../guion/monarca/narracion.json";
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
  Generacion,
  Sol,
  Viaje,
  T,
} from "./Escenas";

export const DURACION_MARIPOSA_MONARCA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MariposaMonarca: React.FC = () => (
  <Short
    carpeta="monarca"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.otono, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.otono, hasta: T.cuatro, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Viaje", desde: T.cuatro, hasta: T.sol, render: (t0) => <Viaje t0={t0} /> },
      { nombre: "Sol", desde: T.sol, hasta: T.antes2, render: (t0) => <Sol t0={t0} /> },
      { nombre: "Generacion", desde: T.antes2, hasta: T.asi, render: (t0) => <Generacion t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sol + reloj en las antenas", T.antenas, T.antes2, C.yellow],
      ["Viajan las bisnietas", T.bisnietas, T.asi, C.yellow],
    ]}
    tics={[0.6, T.oyamel, T.antenas]}
  />
);
