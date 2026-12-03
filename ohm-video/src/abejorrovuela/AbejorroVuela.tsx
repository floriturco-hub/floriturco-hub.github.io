import narracion from "../../guion/abejorrovuela/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Calculo,
  Cierre,
  Frio,
  Gancho,
  Remolino,
  T,
} from "./Escenas";

export const DURACION_ABEJORROVUELA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AbejorroVuela: React.FC = () => (
  <Short
    carpeta="abejorrovuela"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ciencia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ciencia, hasta: T.calculo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Calculo", desde: T.calculo, hasta: T.bate, render: (t0) => <Calculo t0={t0} /> },
      { nombre: "Remolino", desde: T.bate, hasta: T.yp, render: (t0) => <Remolino t0={t0} /> },
      { nombre: "Frio", desde: T.yp, hasta: T.eso, render: (t0) => <Frio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Remolino en el ala", T.remolino, T.yp, C.cyan],
      ["Tiembla con frío", T.tiembla, T.eso, C.orange],
    ]}
    tics={[0.6, T.remolino, T.despega]}
  />
);
