import narracion from "../../guion/tortugacloaca/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bombea,
  Bucle,
  Cierre,
  Cloaca,
  Gancho,
  Mamiferos,
  T,
} from "./Escenas";

export const DURACION_TORTUGACLOACA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TortugaCloaca: React.FC = () => (
  <Short
    carpeta="tortugacloaca"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.australia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.australia, hasta: T.fitzroy, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cloaca", desde: T.fitzroy, hasta: T.bombea, render: (t0) => <Cloaca t0={t0} /> },
      { nombre: "Bombea", desde: T.bombea, hasta: T.ym, render: (t0) => <Bombea t0={t0} /> },
      { nombre: "Mamiferos", desde: T.ym, hasta: T.eso, render: (t0) => <Mamiferos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Saca oxígeno del agua por la cloaca", T.branquias, T.ym, C.cyan],
    ]}
    tics={[0.6, T.cloaca, T.nobel]}
  />
);
