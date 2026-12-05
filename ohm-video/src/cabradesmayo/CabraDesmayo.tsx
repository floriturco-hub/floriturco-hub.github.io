import narracion from "../../guion/cabradesmayo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Patastiesa,
  E1Consciente,
  E2Aprenden,
  E3Sindolor,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CABRADESMAYO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CabraDesmayo: React.FC = () => (
  <Short
    carpeta="cabradesmayo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.asustas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Patastiesa", desde: T.asustas, hasta: T.conscientes, render: (t0) => <E0Patastiesa t0={t0} /> },
      { nombre: "E1Consciente", desde: T.conscientes, hasta: T.jovenes, render: (t0) => <E1Consciente t0={t0} /> },
      { nombre: "E2Aprenden", desde: T.jovenes, hasta: T.yp, render: (t0) => <E2Aprenden t0={t0} /> },
      { nombre: "E3Sindolor", desde: T.yp, hasta: T.eso, render: (t0) => <E3Sindolor t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["patas tiesas", T.asustas, T.conscientes, C.purpleLight],
      ["conscientes", T.conscientes, T.jovenes, C.yellow],
      ["aprenden", T.jovenes, T.yp, C.cyan],
      ["sin dolor", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.estatuas, T.relajarse, T.tennessee, T.comiendo]}
  />
);
