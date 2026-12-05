import narracion from "../../guion/solsonido/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unrugido,
  E1Elvacio,
  E2Unaollagig,
  E3Unconciert,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SOLSONIDO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SolSonido: React.FC = () => (
  <Short
    carpeta="solsonido"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.gas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unrugido", desde: T.gas, hasta: T.vibre, render: (t0) => <E0Unrugido t0={t0} /> },
      { nombre: "E1Elvacio", desde: T.vibre, hasta: T.burbujas, render: (t0) => <E1Elvacio t0={t0} /> },
      { nombre: "E2Unaollagig", desde: T.burbujas, hasta: T.yp, render: (t0) => <E2Unaollagig t0={t0} /> },
      { nombre: "E3Unconciert", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unconciert t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un rugido", T.gas, T.vibre, C.purpleLight],
      ["el vacío", T.vibre, T.burbujas, C.yellow],
      ["una olla gigante", T.burbujas, T.yp, C.cyan],
      ["un concierto", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.nada, T.millones, T.telescopios, T.rock]}
  />
);
