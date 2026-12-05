import narracion from "../../guion/hindenburg/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Hotelesvol,
  E1Elhindenbu,
  E2Elincendio,
  E3Helio,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_HINDENBURG_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Hindenburg: React.FC = () => (
  <Short
    carpeta="hindenburg"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.atlantico, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Hotelesvol", desde: T.atlantico, hasta: T.hindenburg, render: (t0) => <E0Hotelesvol t0={t0} /> },
      { nombre: "E1Elhindenbu", desde: T.hindenburg, hasta: T.jersey, render: (t0) => <E1Elhindenbu t0={t0} /> },
      { nombre: "E2Elincendio", desde: T.jersey, hasta: T.yp, render: (t0) => <E2Elincendio t0={t0} /> },
      { nombre: "E3Helio", desde: T.yp, hasta: T.eso, render: (t0) => <E3Helio t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["hoteles voladores", T.atlantico, T.hindenburg, C.purpleLight],
      ["el Hindenburg", T.hindenburg, T.jersey, C.yellow],
      ["el incendio", T.jersey, T.yp, C.cyan],
      ["helio", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.camarotes, T.inflamable, T.radio, T.arde]}
  />
);
