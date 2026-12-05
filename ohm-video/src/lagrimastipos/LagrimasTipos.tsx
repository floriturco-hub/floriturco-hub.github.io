import narracion from "../../guion/lagrimastipos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Tresllanto,
  E1Basalesyre,
  E2Emocionale,
  E3Almicrosco,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LAGRIMASTIPOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LagrimasTipos: React.FC = () => (
  <Short
    carpeta="lagrimastipos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cebolla, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Tresllanto", desde: T.cebolla, hasta: T.tres, render: (t0) => <E0Tresllanto t0={t0} /> },
      { nombre: "E1Basalesyre", desde: T.tres, hasta: T.emocionales, render: (t0) => <E1Basalesyre t0={t0} /> },
      { nombre: "E2Emocionale", desde: T.emocionales, hasta: T.yp, render: (t0) => <E2Emocionale t0={t0} /> },
      { nombre: "E3Almicrosco", desde: T.yp, hasta: T.eso, render: (t0) => <E3Almicrosco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["tres llantos", T.cebolla, T.tres, C.purpleLight],
      ["basales y reflejas", T.tres, T.emocionales, C.yellow],
      ["emocionales", T.emocionales, T.yp, C.cyan],
      ["al microscopio", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.despedida, T.humo, T.calmarte, T.cristales]}
  />
);
