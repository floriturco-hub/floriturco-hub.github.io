import narracion from "../../guion/aguaorigen/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Rocafundid,
  E1Bolasdenie,
  E2Lapistaqui,
  E3Masviejaqu,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_AGUAORIGEN_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AguaOrigen: React.FC = () => (
  <Short
    carpeta="aguaorigen"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.planeta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Rocafundid", desde: T.planeta, hasta: T.cometas, render: (t0) => <E0Rocafundid t0={t0} /> },
      { nombre: "E1Bolasdenie", desde: T.cometas, hasta: T.quimica, render: (t0) => <E1Bolasdenie t0={t0} /> },
      { nombre: "E2Lapistaqui", desde: T.quimica, hasta: T.yp, render: (t0) => <E2Lapistaqui t0={t0} /> },
      { nombre: "E3Masviejaqu", desde: T.yp, hasta: T.eso, render: (t0) => <E3Masviejaqu t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["roca fundida", T.planeta, T.cometas, C.purpleLight],
      ["bolas de nieve", T.cometas, T.quimica, C.yellow],
      ["la pista química", T.quimica, T.yp, C.cyan],
      ["más vieja que el Sol", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.fundida, T.nieve, T.volcanes, T.sol]}
  />
);
