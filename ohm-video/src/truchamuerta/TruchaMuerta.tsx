import narracion from "../../guion/truchamuerta/narracion.json";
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
  Como,
  Gancho,
  Muerta,
  Remolinos,
  T,
} from "./Escenas";

export const DURACION_TRUCHAMUERTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TruchaMuerta: React.FC = () => (
  <Short
    carpeta="truchamuerta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cientificos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cientificos, hasta: T.piedra, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Remolinos", desde: T.piedra, hasta: T.flacida, render: (t0) => <Remolinos t0={t0} /> },
      { nombre: "Muerta", desde: T.flacida, hasta: T.yp, render: (t0) => <Muerta t0={t0} /> },
      { nombre: "Como", desde: T.yp, hasta: T.eso, render: (t0) => <Como t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Remolinos detrás de la piedra", T.remolinos, T.flacida, C.cyan],
      ["El cuerpo se dobla y avanza", T.dobla, T.eso, C.yellow],
    ]}
    tics={[0.6, T.ig, T.avance]}
  />
);
