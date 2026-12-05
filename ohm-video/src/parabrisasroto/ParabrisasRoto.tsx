import narracion from "../../guion/parabrisasroto/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unatelaran,
  E1Vidriolami,
  E2Sequedapeg,
  E3Vidriotemp,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PARABRISASROTO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ParabrisasRoto: React.FC = () => (
  <Short
    carpeta="parabrisasroto"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.piedra, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unatelaran", desde: T.piedra, hasta: T.laminado, render: (t0) => <E0Unatelaran t0={t0} /> },
      { nombre: "E1Vidriolami", desde: T.laminado, hasta: T.pegados, render: (t0) => <E1Vidriolami t0={t0} /> },
      { nombre: "E2Sequedapeg", desde: T.pegados, hasta: T.yp, render: (t0) => <E2Sequedapeg t0={t0} /> },
      { nombre: "E3Vidriotemp", desde: T.yp, hasta: T.eso, render: (t0) => <E3Vidriotemp t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una telaraña", T.piedra, T.laminado, C.purpleLight],
      ["vidrio laminado", T.laminado, T.pegados, C.yellow],
      ["se queda pegado", T.pegados, T.yp, C.cyan],
      ["vidrio templado", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.telarana, T.presion, T.resina, T.escapar]}
  />
);
