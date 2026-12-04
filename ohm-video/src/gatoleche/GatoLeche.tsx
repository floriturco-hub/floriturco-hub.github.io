import narracion from "../../guion/gatoleche/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Gancho,
  Gusto,
  Intolerancia,
  Lactasa,
  T,
} from "./Escenas";

export const DURACION_GATOLECHE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GatoLeche: React.FC = () => (
  <Short
    carpeta="gatoleche"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peliculas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.peliculas, hasta: T.pequenos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lactasa", desde: T.pequenos, hasta: T.adulto, render: (t0) => <Lactasa t0={t0} /> },
      { nombre: "Intolerancia", desde: T.adulto, hasta: T.yp, render: (t0) => <Intolerancia t0={t0} /> },
      { nombre: "Gusto", desde: T.yp, hasta: T.eso, render: (t0) => <Gusto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["la escena de película", T.peliculas, T.pequenos, C.yellow],
      ["la enzima que se pierde", T.pequenos, T.adulto, C.cyan],
      ["intolerante a la lactosa", T.adulto, T.yp, C.red],
      ["¿y por qué les gusta?", T.yp, T.eso, C.orange],
    ]}
    tics={[0.6, T.idea, T.destetarse, T.diarrea, T.olfato]}
  />
);
