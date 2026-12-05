import narracion from "../../guion/cerebrolados/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Logicosycr,
  E1Sihayfunci,
  E2Ungransalt,
  E3Milcerebro,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CEREBROLADOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CerebroLados: React.FC = () => (
  <Short
    carpeta="cerebrolados"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.logicos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Logicosycr", desde: T.logicos, hasta: T.funciones, render: (t0) => <E0Logicosycr t0={t0} /> },
      { nombre: "E1Sihayfunci", desde: T.funciones, hasta: T.salto, render: (t0) => <E1Sihayfunci t0={t0} /> },
      { nombre: "E2Ungransalt", desde: T.salto, hasta: T.yp, render: (t0) => <E2Ungransalt t0={t0} /> },
      { nombre: "E3Milcerebro", desde: T.yp, hasta: T.eso, render: (t0) => <E3Milcerebro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["lógicos y creativos", T.logicos, T.funciones, C.purpleLight],
      ["sí hay funciones", T.funciones, T.salto, C.yellow],
      ["un gran salto", T.salto, T.yp, C.cyan],
      ["mil cerebros", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.creativos, T.epilepsia, T.dos, T.nadie]}
  />
);
