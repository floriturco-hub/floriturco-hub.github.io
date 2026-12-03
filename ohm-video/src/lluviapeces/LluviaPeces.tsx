import narracion from "../../guion/lluviapeces/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Ciegos,
  Cierre,
  Gancho,
  Subterraneo,
  Tormenta,
  Tromba,
  T,
} from "./Escenas";

export const DURACION_LLUVIAPECES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LluviaPeces: React.FC = () => (
  <Short
    carpeta="lluviapeces"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.honduras, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.honduras, hasta: T.yoro, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tormenta", desde: T.yoro, hasta: T.tromba, render: (t0) => <Tormenta t0={t0} /> },
      { nombre: "Tromba", desde: T.tromba, hasta: T.investigadores, render: (t0) => <Tromba t0={t0} /> },
      { nombre: "Ciegos", desde: T.investigadores, hasta: T.yp, render: (t0) => <Ciegos t0={t0} /> },
      { nombre: "Subterraneo", desde: T.yp, hasta: T.eso, render: (t0) => <Subterraneo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El mar está a 200 km", T.doscientos, T.investigadores, C.red],
      ["Peces de río subterráneo", T.rios, T.eso, C.cyan],
    ]}
    tics={[0.6, T.palidos, T.superficie]}
  />
);
