import narracion from "../../guion/dunas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Avalancha,
  Bramador,
  Bucle,
  Cierre,
  Gancho,
  Requisitos,
  Sonido,
  T,
} from "./Escenas";

export const DURACION_DUNAS_CANTAN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DunasCantan: React.FC = () => (
  <Short
    carpeta="dunas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.desiertos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.desiertos, hasta: T.decenas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Requisitos", desde: T.decenas, hasta: T.avalancha, render: (t0) => <Requisitos t0={t0} /> },
      { nombre: "Avalancha", desde: T.avalancha, hasta: T.grave, render: (t0) => <Avalancha t0={t0} /> },
      { nombre: "Sonido", desde: T.grave, hasta: T.chile2, render: (t0) => <Sonido t0={t0} /> },
      { nombre: "Bramador", desde: T.chile2, hasta: T.eso, render: (t0) => <Bramador t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Granos chocando al mismo ritmo", T.ritmo, T.grave, C.yellow],
      ["Se oye a kilómetros", T.kilometros, T.chile2, C.cyan],
    ]}
    tics={[0.6, T.vibra, T.bramador]}
  />
);
