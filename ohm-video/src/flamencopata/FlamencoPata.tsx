import narracion from "../../guion/flamencopata/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Calor,
  Ciencia,
  Cierre,
  Gancho,
  Muertos,
  T,
} from "./Escenas";

export const DURACION_FLAMENCOPATA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FlamencoPata: React.FC = () => (
  <Short
    carpeta="flamencopata"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.flamencos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.flamencos, hasta: T.calor, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Calor", desde: T.calor, hasta: T.n2017, render: (t0) => <Calor t0={t0} /> },
      { nombre: "Ciencia", desde: T.n2017, hasta: T.yp, render: (t0) => <Ciencia t0={t0} /> },
      { nombre: "Muertos", desde: T.yp, hasta: T.eso, render: (t0) => <Muertos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["horas sobre una pata", T.flamencos, T.calor, C.red],
      ["ahorrar calor", T.calor, T.n2017, C.cyan],
      ["menos esfuerzo", T.n2017, T.yp, C.yellow],
      ["el experimento", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.dormidos, T.mitad, T.bloquean, T.sostenia]}
  />
);
