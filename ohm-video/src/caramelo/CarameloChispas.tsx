import narracion from "../../guion/caramelo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cargas,
  Cierre,
  Gancho,
  Gaulteria,
  Prueba,
  Tribo,
  T,
} from "./Escenas";

export const DURACION_CARAMELO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CarameloChispas: React.FC = () => (
  <Short
    carpeta="caramelo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.muerde, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.muerde, hasta: T.llama, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tribo", desde: T.llama, hasta: T.partirse, render: (t0) => <Tribo t0={t0} /> },
      { nombre: "Cargas", desde: T.partirse, hasta: T.aceite, render: (t0) => <Cargas t0={t0} /> },
      { nombre: "Gaulteria", desde: T.aceite, hasta: T.como2, render: (t0) => <Gaulteria t0={t0} /> },
      { nombre: "Prueba", desde: T.como2, hasta: T.eso, render: (t0) => <Prueba t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Triboluminiscencia", T.triboluminiscencia, T.partirse, C.cyan],
      ["Gaulteria: UV → azul", T.aceite, T.como2, C.yellow],
    ]}
    tics={[0.6, T.romper, T.descargas]}
  />
);
