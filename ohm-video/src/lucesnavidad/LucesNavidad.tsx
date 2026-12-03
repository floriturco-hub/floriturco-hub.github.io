import narracion from "../../guion/lucesnavidad/narracion.json";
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
  Parpadeo,
  Serie,
  Truco,
  T,
} from "./Escenas";

export const DURACION_LUCESNAVIDAD_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LucesNavidad: React.FC = () => (
  <Short
    carpeta="lucesnavidad"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.luces, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.luces, hasta: T.serie, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Serie", desde: T.serie, hasta: T.truco, render: (t0) => <Serie t0={t0} /> },
      { nombre: "Truco", desde: T.truco, hasta: T.yp, render: (t0) => <Truco t0={t0} /> },
      { nombre: "Parpadeo", desde: T.yp, hasta: T.eso, render: (t0) => <Parpadeo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Circuito en serie", T.serie, T.truco, C.cyan],
      ["Derivador soldado", T.suelda, T.yp, C.yellow],
    ]}
    tics={[0.6, T.rompe, T.cerrar]}
  />
);
