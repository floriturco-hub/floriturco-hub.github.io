import narracion from "../../guion/espaciosilencio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Explosiond,
  E1Empujarmol,
  E2Nadaqueemp,
  E3Elagujeron,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ESPACIOSILENCIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EspacioSilencio: React.FC = () => (
  <Short
    carpeta="espaciosilencio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peliculas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Explosiond", desde: T.peliculas, hasta: T.vibracion, render: (t0) => <E0Explosiond t0={t0} /> },
      { nombre: "E1Empujarmol", desde: T.vibracion, hasta: T.espacio, render: (t0) => <E1Empujarmol t0={t0} /> },
      { nombre: "E2Nadaqueemp", desde: T.espacio, hasta: T.yp, render: (t0) => <E2Nadaqueemp t0={t0} /> },
      { nombre: "E3Elagujeron", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elagujeron t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["explosión de cine", T.peliculas, T.vibracion, C.purpleLight],
      ["empujar moléculas", T.vibracion, T.espacio, C.yellow],
      ["nada que empujar", T.espacio, T.yp, C.cyan],
      ["el agujero negro", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.estruendo, T.domino, T.destello, T.oirlas]}
  />
);
