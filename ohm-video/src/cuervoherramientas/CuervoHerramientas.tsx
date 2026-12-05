import narracion from "../../guion/cuervoherramientas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ganchos,
  E1Artesanos,
  E2Aprenden,
  E3Betty,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CUERVOHERRAMIENTAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CuervoHerramientas: React.FC = () => (
  <Short
    carpeta="cuervoherramientas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.caledonia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ganchos", desde: T.caledonia, hasta: T.ramitas, render: (t0) => <E0Ganchos t0={t0} /> },
      { nombre: "E1Artesanos", desde: T.ramitas, hasta: T.jovenes, render: (t0) => <E1Artesanos t0={t0} /> },
      { nombre: "E2Aprenden", desde: T.jovenes, hasta: T.yp, render: (t0) => <E2Aprenden t0={t0} /> },
      { nombre: "E3Betty", desde: T.yp, hasta: T.eso, render: (t0) => <E3Betty t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ganchos", T.caledonia, T.ramitas, C.purpleLight],
      ["artesanos", T.ramitas, T.jovenes, C.yellow],
      ["aprenden", T.jovenes, T.yp, C.cyan],
      ["Betty", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.insectos, T.sierras, T.simios, T.tubo]}
  />
);
