import narracion from "../../guion/arrozlavar/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Enjuagar,
  E1Aguaturbia,
  E2Pegamento,
  E3Elarsenico,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ARROZLAVAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArrozLavar: React.FC = () => (
  <Short
    carpeta="arrozlavar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.enjuaga, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Enjuagar", desde: T.enjuaga, hasta: T.turbia, render: (t0) => <E0Enjuagar t0={t0} /> },
      { nombre: "E1Aguaturbia", desde: T.turbia, hasta: T.pegamento, render: (t0) => <E1Aguaturbia t0={t0} /> },
      { nombre: "E2Pegamento", desde: T.pegamento, hasta: T.yp, render: (t0) => <E2Pegamento t0={t0} /> },
      { nombre: "E3Elarsenico", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elarsenico t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["¿enjuagar?", T.enjuaga, T.turbia, C.purpleLight],
      ["agua turbia", T.turbia, T.pegamento, C.yellow],
      ["pegamento", T.pegamento, T.yp, C.cyan],
      ["el arsénico", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.directo, T.pulirlos, T.risotto, T.arrozales]}
  />
);
