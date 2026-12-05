import narracion from "../../guion/mouseoptico/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sinbolita,
  E1Unacamara,
  E2Comparafot,
  E3Elvidrio,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MOUSEOPTICO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MouseOptico: React.FC = () => (
  <Short
    carpeta="mouseoptico"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.bolita, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sinbolita", desde: T.bolita, hasta: T.camara, render: (t0) => <E0Sinbolita t0={t0} /> },
      { nombre: "E1Unacamara", desde: T.camara, hasta: T.compara, render: (t0) => <E1Unacamara t0={t0} /> },
      { nombre: "E2Comparafot", desde: T.compara, hasta: T.yp, render: (t0) => <E2Comparafot t0={t0} /> },
      { nombre: "E3Elvidrio", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elvidrio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin bolita", T.bolita, T.camara, C.purpleLight],
      ["una cámara", T.camara, T.compara, C.yellow],
      ["compara fotos", T.compara, T.yp, C.cyan],
      ["el vidrio", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.roja, T.rugosidades, T.cursor, T.iguales]}
  />
);
