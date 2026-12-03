import narracion from "../../guion/ardillabellotas/narracion.json";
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
  Ladrones,
  Memoria,
  Plantar,
  T,
} from "./Escenas";

export const DURACION_ARDILLABELLOTAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArdillaBellotas: React.FC = () => (
  <Short
    carpeta="ardillabellotas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.otono, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.otono, hasta: T.memoria, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Memoria", desde: T.memoria, hasta: T.profundidad, render: (t0) => <Memoria t0={t0} /> },
      { nombre: "Plantar", desde: T.profundidad, hasta: T.yp, render: (t0) => <Plantar t0={t0} /> },
      { nombre: "Ladrones", desde: T.yp, hasta: T.eso, render: (t0) => <Ladrones t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Bellotas olvidadas", T.todas, T.robles, C.orange],
      ["Escondite falso", T.mirando, T.eso, C.yellow],
    ]}
    tics={[0.6, T.todas, T.plantar, T.vacio]}
  />
);
