import narracion from "../../guion/lunasismos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Rocamuerta,
  E1Sismografo,
  E2Causas,
  E3Unacampana,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LUNASISMOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LunaSismos: React.FC = () => (
  <Short
    carpeta="lunasismos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.roca, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Rocamuerta", desde: T.roca, hasta: T.apolo, render: (t0) => <E0Rocamuerta t0={t0} /> },
      { nombre: "E1Sismografo", desde: T.apolo, hasta: T.gravedad, render: (t0) => <E1Sismografo t0={t0} /> },
      { nombre: "E2Causas", desde: T.gravedad, hasta: T.yp, render: (t0) => <E2Causas t0={t0} /> },
      { nombre: "E3Unacampana", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unacampana t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["roca muerta", T.roca, T.apolo, C.purpleLight],
      ["sismógrafos", T.apolo, T.gravedad, C.yellow],
      ["causas", T.gravedad, T.yp, C.cyan],
      ["una campana", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.volcanes, T.lunamotos, T.encogiendo, T.campana]}
  />
);
