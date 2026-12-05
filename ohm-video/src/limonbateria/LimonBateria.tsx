import narracion from "../../guion/limonbateria/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unfoco,
  E1Dosmetales,
  E2Electrones,
  E3Cientosdel,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LIMONBATERIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LimonBateria: React.FC = () => (
  <Short
    carpeta="limonbateria"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.monedas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unfoco", desde: T.monedas, hasta: T.metales, render: (t0) => <E0Unfoco t0={t0} /> },
      { nombre: "E1Dosmetales", desde: T.metales, hasta: T.acido, render: (t0) => <E1Dosmetales t0={t0} /> },
      { nombre: "E2Electrones", desde: T.acido, hasta: T.yp, render: (t0) => <E2Electrones t0={t0} /> },
      { nombre: "E3Cientosdel", desde: T.yp, hasta: T.eso, render: (t0) => <E3Cientosdel t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un foco", T.monedas, T.metales, C.purpleLight],
      ["dos metales", T.metales, T.acido, C.yellow],
      ["electrones", T.acido, T.yp, C.cyan],
      ["cientos de limones", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.foco, T.cobre, T.voltio, T.horas]}
  />
);
