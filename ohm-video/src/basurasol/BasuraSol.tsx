import narracion from "../../guion/basurasol/narracion.json";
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
  Combustible,
  Escapar,
  Frenar,
  Gancho,
  Lado,
  T,
} from "./Escenas";

export const DURACION_BASURA_SOL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BasuraSol: React.FC = () => (
  <Short
    carpeta="basurasol"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mandar, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mandar, hasta: T.problema, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lado", desde: T.problema, hasta: T.para, render: (t0) => <Lado t0={t0} /> },
      { nombre: "Frenar", desde: T.para, hasta: T.frenar2, render: (t0) => <Frenar t0={t0} /> },
      { nombre: "Combustible", desde: T.frenar2, hasta: T.cambio, render: (t0) => <Combustible t0={t0} /> },
      { nombre: "Escapar", desde: T.cambio, hasta: T.por, render: (t0) => <Escapar t0={t0} /> },
      { nombre: "Cierre", desde: T.por, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["30 km/s de lado", T.kilometros, T.para, C.cyan],
      ["+12 km/s y fuera", T.kilometros2, T.por, C.yellow],
    ]}
    tics={[0.6, T.problema, T.cambio]}
  />
);
