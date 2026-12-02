import narracion from "../../guion/solapaga/narracion.json";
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
  Despues,
  Frio,
  Gancho,
  Gravedad,
  Luz,
  T,
} from "./Escenas";

export const DURACION_SOL_APAGA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SolApaga: React.FC = () => (
  <Short
    carpeta="solapaga"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.imagina, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.imagina, hasta: T.luz, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Luz", desde: T.luz, hasta: T.gravedad, render: (t0) => <Luz t0={t0} /> },
      { nombre: "Gravedad", desde: T.gravedad, hasta: T.despues, render: (t0) => <Gravedad t0={t0} /> },
      { nombre: "Despues", desde: T.despues, hasta: T.superficie, render: (t0) => <Despues t0={t0} /> },
      { nombre: "Frio", desde: T.superficie, hasta: T.cuanto, render: (t0) => <Frio t0={t0} /> },
      { nombre: "Cierre", desde: T.cuanto, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["8 min 20 s de luz en camino", T.minutos, T.gravedad, C.yellow],
      ["Bajo cero en una semana", T.semana, T.cuanto, C.cyan],
    ]}
    tics={[0.6, T.desaparece, T.despues]}
  />
);
