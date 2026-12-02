import narracion from "../../guion/cucharada/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Atomos,
  Bucle,
  Cierre,
  Ciudad,
  Estrella,
  Gancho,
  Humanidad,
  Peso,
  T,
} from "./Escenas";

export const DURACION_CUCHARADA_ESTRELLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CucharadaEstrella: React.FC = () => (
  <Short
    carpeta="cucharada"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.gris, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.gris, hasta: T.materia, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Estrella", desde: T.materia, hasta: T.masa, render: (t0) => <Estrella t0={t0} /> },
      { nombre: "Ciudad", desde: T.masa, hasta: T.atomos, render: (t0) => <Ciudad t0={t0} /> },
      { nombre: "Atomos", desde: T.atomos, hasta: T.cucharadita2, render: (t0) => <Atomos t0={t0} /> },
      { nombre: "Peso", desde: T.cucharadita2, hasta: T.compararla, render: (t0) => <Peso t0={t0} /> },
      { nombre: "Humanidad", desde: T.compararla, hasta: T.eso, render: (t0) => <Humanidad t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Estrella de neutrones", T.neutrones, T.masa, C.cyan],
      ["Más que toda la humanidad", T.cuatro, T.eso, C.yellow],
    ]}
    tics={[0.6, T.explota, T.miles]}
  />
);
