import narracion from "../../guion/tororojo/narracion.json";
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
  Experimento,
  Gancho,
  Movimiento,
  Tradicion,
  Vision,
  T,
} from "./Escenas";

export const DURACION_TORO_ROJO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ToroRojo: React.FC = () => (
  <Short
    carpeta="tororojo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.corridas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.corridas, hasta: T.distinguen, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Vision", desde: T.distinguen, hasta: T.provoca, render: (t0) => <Vision t0={t0} /> },
      { nombre: "Movimiento", desde: T.provoca, hasta: T.experimentos, render: (t0) => <Movimiento t0={t0} /> },
      { nombre: "Experimento", desde: T.experimentos, hasta: T.tradicion, render: (t0) => <Experimento t0={t0} /> },
      { nombre: "Tradicion", desde: T.tradicion, hasta: T.al2, render: (t0) => <Tradicion t0={t0} /> },
      { nombre: "Cierre", desde: T.al2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Visión de 2 colores", T.conos, T.provoca, C.yellow],
      ["Lo que importa: el movimiento", T.embistieron, T.tradicion, C.cyan],
    ]}
    tics={[0.6, T.movimiento, T.quietas]}
  />
);
