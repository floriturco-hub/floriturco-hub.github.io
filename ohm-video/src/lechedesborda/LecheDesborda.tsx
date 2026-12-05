import narracion from "../../guion/lechedesborda/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Subeyseder,
  E1Elagua,
  E2Lanata,
  E3Cucharadem,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LECHEDESBORDA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LecheDesborda: React.FC = () => (
  <Short
    carpeta="lechedesborda"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.distraes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Subeyseder", desde: T.distraes, hasta: T.agua, render: (t0) => <E0Subeyseder t0={t0} /> },
      { nombre: "E1Elagua", desde: T.agua, hasta: T.nata, render: (t0) => <E1Elagua t0={t0} /> },
      { nombre: "E2Lanata", desde: T.nata, hasta: T.yp, render: (t0) => <E2Lanata t0={t0} /> },
      { nombre: "E3Cucharadem", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cucharadem t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sube y se derrama", T.distraes, T.agua, C.purpleLight],
      ["el agua", T.agua, T.nata, C.yellow],
      ["la nata", T.nata, T.yp, C.cyan],
      ["cuchara de madera", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.olla, T.proteinas, T.globo, T.madera]}
  />
);
