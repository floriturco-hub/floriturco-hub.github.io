import narracion from "../../guion/lunasangre/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Amaneceres,
  Bucle,
  Cierre,
  Filtro,
  Gancho,
  Lente,
  Sombra,
  T,
} from "./Escenas";

export const DURACION_LUNASANGRE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LunaSangre: React.FC = () => (
  <Short
    carpeta="lunasangre"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.eclipse, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.eclipse, hasta: T.tierra, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Sombra", desde: T.tierra, hasta: T.atmosfera, render: (t0) => <Sombra t0={t0} /> },
      { nombre: "Filtro", desde: T.atmosfera, hasta: T.ademas, render: (t0) => <Filtro t0={t0} /> },
      { nombre: "Lente", desde: T.ademas, hasta: T.yp, render: (t0) => <Lente t0={t0} /> },
      { nombre: "Amaneceres", desde: T.yp, hasta: T.eso, render: (t0) => <Amaneceres t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El aire desvía el azul", T.azul, T.roja, C.cyan],
      ["La luz roja se dobla hacia la Luna", T.lente, T.yp, C.yellow],
    ]}
    tics={[0.6, T.bordes, T.amaneceres]}
  />
);
