import narracion from "../../guion/tiburonballena/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unautobus,
  E1Plancton,
  E2Unfiltro,
  E3Ungigantet,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_TIBURONBALLENA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const TiburonBallena: React.FC = () => (
  <Short
    carpeta="tiburonballena"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.doce, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unautobus", desde: T.doce, hasta: T.plancton, render: (t0) => <E0Unautobus t0={t0} /> },
      { nombre: "E1Plancton", desde: T.plancton, hasta: T.boca, render: (t0) => <E1Plancton t0={t0} /> },
      { nombre: "E2Unfiltro", desde: T.boca, hasta: T.yp, render: (t0) => <E2Unfiltro t0={t0} /> },
      { nombre: "E3Ungigantet", desde: T.yp, hasta: T.eso, render: (t0) => <E3Ungigantet t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un autobús", T.doce, T.plancton, C.purpleLight],
      ["plancton", T.plancton, T.boca, C.yellow],
      ["un filtro", T.boca, T.yp, C.cyan],
      ["un gigante tranquilo", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.autobus, T.algas, T.manchas, T.bucea]}
  />
);
