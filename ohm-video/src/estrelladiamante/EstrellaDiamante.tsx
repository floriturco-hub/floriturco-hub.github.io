import narracion from "../../guion/estrelladiamante/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Lucy,
  E1Enanablanc,
  E2Undiamante,
  E3Losbeatles,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ESTRELLADIAMANTE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EstrellaDiamante: React.FC = () => (
  <Short
    carpeta="estrelladiamante"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cincuenta, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Lucy", desde: T.cincuenta, hasta: T.enana, render: (t0) => <E0Lucy t0={t0} /> },
      { nombre: "E1Enanablanc", desde: T.enana, hasta: T.presion, render: (t0) => <E1Enanablanc t0={t0} /> },
      { nombre: "E2Undiamante", desde: T.presion, hasta: T.yp, render: (t0) => <E2Undiamante t0={t0} /> },
      { nombre: "E3Losbeatles", desde: T.yp, hasta: T.eso, render: (t0) => <E3Losbeatles t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Lucy", T.cincuenta, T.enana, C.purpleLight],
      ["enana blanca", T.enana, T.presion, C.yellow],
      ["un diamante", T.presion, T.yp, C.cyan],
      ["los Beatles", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.lucy, T.carbono, T.sol, T.beatles]}
  />
);
