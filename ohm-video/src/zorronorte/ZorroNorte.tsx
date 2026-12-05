import narracion from "../../guion/zorronorte/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Decabeza,
  E1600saltos,
  E2Siemprealn,
  E370deaciert,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ZORRONORTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ZorroNorte: React.FC = () => (
  <Short
    carpeta="zorronorte"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ratones, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Decabeza", desde: T.ratones, hasta: T.oido, render: (t0) => <E0Decabeza t0={t0} /> },
      { nombre: "E1600saltos", desde: T.oido, hasta: T.noreste, render: (t0) => <E1600saltos t0={t0} /> },
      { nombre: "E2Siemprealn", desde: T.noreste, hasta: T.yp, render: (t0) => <E2Siemprealn t0={t0} /> },
      { nombre: "E370deaciert", desde: T.yp, hasta: T.eso, render: (t0) => <E370deaciert t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["de cabeza", T.ratones, T.oido, C.purpleLight],
      ["600 saltos", T.oido, T.noreste, C.yellow],
      ["siempre al noreste", T.noreste, T.yp, C.cyan],
      ["70 % de acierto", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.cabeza, T.seiscientos, T.mira, T.nunca]}
  />
);
