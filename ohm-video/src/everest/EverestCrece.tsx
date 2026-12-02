import narracion from "../../guion/everest/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Arun,
  Bucle,
  Choque,
  Cierre,
  Empuja,
  Gancho,
  Viaje,
  T,
} from "./Escenas";

export const DURACION_EVEREST_CRECE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EverestCrece: React.FC = () => (
  <Short
    carpeta="everest"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.alta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.alta, hasta: T.cincuenta, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Viaje", desde: T.cincuenta, hasta: T.asia, render: (t0) => <Viaje t0={t0} /> },
      { nombre: "Choque", desde: T.asia, hasta: T.terminado, render: (t0) => <Choque t0={t0} /> },
      { nombre: "Empuja", desde: T.terminado, hasta: T.rio2, render: (t0) => <Empuja t0={t0} /> },
      { nombre: "Arun", desde: T.rio2, hasta: T.everest2, render: (t0) => <Arun t0={t0} /> },
      { nombre: "Cierre", desde: T.everest2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["La India sigue empujando", T.empujando, T.rio2, C.yellow],
      ["El río aligera la corteza", T.rebota, T.everest2, C.cyan],
    ]}
    tics={[0.6, T.arrugo, T.rebota]}
  />
);
