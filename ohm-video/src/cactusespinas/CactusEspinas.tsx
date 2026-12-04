import narracion from "../../guion/cactusespinas/narracion.json";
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
  Funciones,
  Gancho,
  Hojas,
  Tallo,
  T,
} from "./Escenas";

export const DURACION_CACTUSESPINAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CactusEspinas: React.FC = () => (
  <Short
    carpeta="cactusespinas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.solo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.solo, hasta: T.desierto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tallo", desde: T.desierto, hasta: T.protegen, render: (t0) => <Tallo t0={t0} /> },
      { nombre: "Funciones", desde: T.protegen, hasta: T.yp, render: (t0) => <Funciones t0={t0} /> },
      { nombre: "Hojas", desde: T.yp, hasta: T.eso, render: (t0) => <Hojas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no solo defensa", T.solo, T.desierto, C.orange],
      ["el tallo hace todo", T.desierto, T.protegen, C.yellow],
      ["espinas multiuso", T.protegen, T.yp, C.cyan],
      ["hojas modificadas", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.defenderse, T.esponja, T.atrapan, T.agujas]}
  />
);
