import narracion from "../../guion/perrosudor/narracion.json";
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
  Jadeo,
  Patas,
  Sudor,
  T,
} from "./Escenas";

export const DURACION_PERROSUDOR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PerroSudor: React.FC = () => (
  <Short
    carpeta="perrosudor"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.lengua, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.lengua, hasta: T.sudan, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Sudor", desde: T.sudan, hasta: T.jadean, render: (t0) => <Sudor t0={t0} /> },
      { nombre: "Jadeo", desde: T.jadean, hasta: T.yp, render: (t0) => <Jadeo t0={t0} /> },
      { nombre: "Patas", desde: T.yp, hasta: T.eso, render: (t0) => <Patas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sudan por las patas", T.sudan, T.jadean, C.cyan],
      ["Jadeo", T.jadean, T.yp, C.red],
    ]}
    tics={[0.6, T.almohadillas, T.palomitas]}
  />
);
