import narracion from "../../guion/airbagrapido/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Antesdepar,
  E1Sensores,
  E230milisegu,
  E3Agujeros,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_AIRBAGRAPIDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AirbagRapido: React.FC = () => (
  <Short
    carpeta="airbagrapido"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.choque, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Antesdepar", desde: T.choque, hasta: T.sensores, render: (t0) => <E0Antesdepar t0={t0} /> },
      { nombre: "E1Sensores", desde: T.sensores, hasta: T.treinta, render: (t0) => <E1Sensores t0={t0} /> },
      { nombre: "E230milisegu", desde: T.treinta, hasta: T.yp, render: (t0) => <E230milisegu t0={t0} /> },
      { nombre: "E3Agujeros", desde: T.yp, hasta: T.eso, render: (t0) => <E3Agujeros t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["antes de parpadear", T.choque, T.sensores, C.purpleLight],
      ["sensores", T.sensores, T.treinta, C.yellow],
      ["30 milisegundos", T.treinta, T.yp, C.cyan],
      ["agujeros", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.parpadear, T.nitrogeno, T.tablero, T.suavemente]}
  />
);
