import narracion from "../../guion/esponjaanimal/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Sinorganos,
  E1Muyantigua,
  E2Unfiltrovi,
  E3Serearma,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ESPONJAANIMAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EsponjaAnimal: React.FC = () => (
  <Short
    carpeta="esponjaanimal"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cerebro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Sinorganos", desde: T.cerebro, hasta: T.antiguos, render: (t0) => <E0Sinorganos t0={t0} /> },
      { nombre: "E1Muyantigua", desde: T.antiguos, hasta: T.latigos, render: (t0) => <E1Muyantigua t0={t0} /> },
      { nombre: "E2Unfiltrovi", desde: T.latigos, hasta: T.yp, render: (t0) => <E2Unfiltrovi t0={t0} /> },
      { nombre: "E3Serearma", desde: T.yp, hasta: T.eso, render: (t0) => <E3Serearma t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["sin órganos", T.cerebro, T.antiguos, C.purpleLight],
      ["muy antiguas", T.antiguos, T.latigos, C.yellow],
      ["un filtro vivo", T.latigos, T.yp, C.cyan],
      ["se rearma", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.boca, T.poros, T.bano, T.nueva]}
  />
);
