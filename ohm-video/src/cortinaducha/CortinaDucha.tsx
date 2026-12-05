import narracion from "../../guion/cortinaducha/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Setepega,
  E1Elairecali,
  E2Lasimulaci,
  E3Unremolino,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CORTINADUCHA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CortinaDucha: React.FC = () => (
  <Short
    carpeta="cortinaducha"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.caliente, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Setepega", desde: T.caliente, hasta: T.explicaciones, render: (t0) => <E0Setepega t0={t0} /> },
      { nombre: "E1Elairecali", desde: T.explicaciones, hasta: T.ingeniero, render: (t0) => <E1Elairecali t0={t0} /> },
      { nombre: "E2Lasimulaci", desde: T.ingeniero, hasta: T.yp, render: (t0) => <E2Lasimulaci t0={t0} /> },
      { nombre: "E3Unremolino", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unremolino t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["se te pega", T.caliente, T.explicaciones, C.purpleLight],
      ["¿el aire caliente?", T.explicaciones, T.ingeniero, C.yellow],
      ["la simulación", T.ingeniero, T.yp, C.cyan],
      ["un remolino", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.piernas, T.fria, T.semanas, T.presion]}
  />
);
