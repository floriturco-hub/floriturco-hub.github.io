import narracion from "../../guion/calamargigante/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ojosdebalo,
  E1Elcalamar,
  E2Enlaoscuri,
  E3Cachalotes,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CALAMARGIGANTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CalamarGigante: React.FC = () => (
  <Short
    carpeta="calamargigante"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.balon, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ojosdebalo", desde: T.balon, hasta: T.gigante, render: (t0) => <E0Ojosdebalo t0={t0} /> },
      { nombre: "E1Elcalamar", desde: T.gigante, hasta: T.destellos, render: (t0) => <E1Elcalamar t0={t0} /> },
      { nombre: "E2Enlaoscuri", desde: T.destellos, hasta: T.yp, render: (t0) => <E2Enlaoscuri t0={t0} /> },
      { nombre: "E3Cachalotes", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cachalotes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ojos de balón", T.balon, T.gigante, C.purpleLight],
      ["el calamar", T.gigante, T.destellos, C.yellow],
      ["en la oscuridad", T.destellos, T.yp, C.cyan],
      ["cachalotes", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.profundidad, T.kilos, T.fotografio, T.escapar]}
  />
);
