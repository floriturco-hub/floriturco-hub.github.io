import narracion from "../../guion/mpemba/narracion.json";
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
  Discuten,
  Explicaciones,
  Gancho,
  Logica,
  Mpemba,
  T,
} from "./Escenas";

export const DURACION_MPEMBA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AguaMpemba: React.FC = () => (
  <Short
    carpeta="mpemba"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.absurdo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.absurdo, hasta: T.logico, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Logica", desde: T.logico, hasta: T.explicaciones, render: (t0) => <Logica t0={t0} /> },
      { nombre: "Explicaciones", desde: T.explicaciones, hasta: T.siempre, render: (t0) => <Explicaciones t0={t0} /> },
      { nombre: "Discuten", desde: T.siempre, hasta: T.estudiante2, render: (t0) => <Discuten t0={t0} /> },
      { nombre: "Mpemba", desde: T.estudiante2, hasta: T.eso, render: (t0) => <Mpemba t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Evaporación, gases, corrientes", T.evapora, T.siempre, C.cyan],
      ["Efecto Mpemba (1963)", T.erasto, T.eso, C.yellow],
    ]}
    tics={[0.6, T.experimentos, T.erasto]}
  />
);
