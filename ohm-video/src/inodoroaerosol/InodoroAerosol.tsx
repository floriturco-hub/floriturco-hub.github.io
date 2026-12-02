import narracion from "../../guion/inodoroaerosol/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Altura,
  Bucle,
  Cierre,
  Flotan,
  Gancho,
  Jalar,
  Laser,
  T,
} from "./Escenas";

export const DURACION_INODORO_AEROSOL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const InodoroAerosol: React.FC = () => (
  <Short
    carpeta="inodoroaerosol"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mucho, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mucho, hasta: T.jalas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Jalar", desde: T.jalas, hasta: T.universidad, render: (t0) => <Jalar t0={t0} /> },
      { nombre: "Laser", desde: T.universidad, hasta: T.disparada, render: (t0) => <Laser t0={t0} /> },
      { nombre: "Altura", desde: T.disparada, hasta: T.gotas, render: (t0) => <Altura t0={t0} /> },
      { nombre: "Flotan", desde: T.gotas, hasta: T.bajar, render: (t0) => <Flotan t0={t0} /> },
      { nombre: "Cierre", desde: T.bajar, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Láser verde", T.laseres, T.disparada, C.yellow],
      ["Hasta tu cara", T.cara, T.gotas, C.yellow],
    ]}
    tics={[0.6, T.fuerza, T.laseres]}
  />
);
