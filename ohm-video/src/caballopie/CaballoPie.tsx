import narracion from "../../guion/caballopie/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Dormidodep,
  E1Unbloqueo,
  E2Listoparah,
  E3Elrem,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CABALLOPIE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CaballoPie: React.FC = () => (
  <Short
    carpeta="caballopie"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ojos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Dormidodep", desde: T.ojos, hasta: T.bloqueo, render: (t0) => <E0Dormidodep t0={t0} /> },
      { nombre: "E1Unbloqueo", desde: T.bloqueo, hasta: T.dormitar, render: (t0) => <E1Unbloqueo t0={t0} /> },
      { nombre: "E2Listoparah", desde: T.dormitar, hasta: T.yp, render: (t0) => <E2Listoparah t0={t0} /> },
      { nombre: "E3Elrem", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elrem t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["dormido de pie", T.ojos, T.bloqueo, C.purpleLight],
      ["un bloqueo", T.bloqueo, T.dormitar, C.yellow],
      ["listo para huir", T.dormitar, T.yp, C.cyan],
      ["el REM", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.caerse, T.musculos, T.llanura, T.minutos]}
  />
);
