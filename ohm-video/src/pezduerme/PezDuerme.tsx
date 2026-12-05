import narracion from "../../guion/pezduerme/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sinparpado,
  E1Casiquieto,
  E2Comonosotr,
  E3Elpezloro,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PEZDUERME_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PezDuerme: React.FC = () => (
  <Short
    carpeta="pezduerme"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cerrar, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sinparpado", desde: T.cerrar, hasta: T.actividad, render: (t0) => <E0Sinparpado t0={t0} /> },
      { nombre: "E1Casiquieto", desde: T.actividad, hasta: T.noche, render: (t0) => <E1Casiquieto t0={t0} /> },
      { nombre: "E2Comonosotr", desde: T.noche, hasta: T.yp, render: (t0) => <E2Comonosotr t0={t0} /> },
      { nombre: "E3Elpezloro", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elpezloro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin párpados", T.cerrar, T.actividad, C.purpleLight],
      ["casi quietos", T.actividad, T.noche, C.yellow],
      ["como nosotros", T.noche, T.yp, C.cyan],
      ["el pez loro", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.duermen, T.reaccionar, T.cebra, T.parasito]}
  />
);
