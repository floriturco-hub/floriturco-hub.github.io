import narracion from "../../guion/pestanas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Elmismolar,
  E1Untercio,
  E2Tuneldevie,
  E3Laspostiza,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PESTANAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PestanasLargo: React.FC = () => (
  <Short
    carpeta="pestanas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mamiferos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Elmismolar", desde: T.mamiferos, hasta: T.quince, render: (t0) => <E0Elmismolar t0={t0} /> },
      { nombre: "E1Untercio", desde: T.quince, hasta: T.tunel, render: (t0) => <E1Untercio t0={t0} /> },
      { nombre: "E2Tuneldevie", desde: T.tunel, hasta: T.yp, render: (t0) => <E2Tuneldevie t0={t0} /> },
      { nombre: "E3Laspostiza", desde: T.yp, hasta: T.eso, render: (t0) => <E3Laspostiza t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["el mismo largo", T.mamiferos, T.quince, C.purpleLight],
      ["un tercio", T.quince, T.tunel, C.yellow],
      ["túnel de viento", T.tunel, T.yp, C.cyan],
      ["las postizas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.largo, T.tercio, T.lagrimas, T.secan]}
  />
);
