import narracion from "../../guion/arcoirislunar/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Conelsol,
  E1Lunares,
  E2Lascondici,
  E3Blancos,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ARCOIRISLUNAR_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ArcoirisLunar: React.FC = () => (
  <Short
    carpeta="arcoirislunar"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sol, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Conelsol", desde: T.sol, hasta: T.lunares, render: (t0) => <E0Conelsol t0={t0} /> },
      { nombre: "E1Lunares", desde: T.lunares, hasta: T.brillante, render: (t0) => <E1Lunares t0={t0} /> },
      { nombre: "E2Lascondici", desde: T.brillante, hasta: T.yp, render: (t0) => <E2Lascondici t0={t0} /> },
      { nombre: "E3Blancos", desde: T.yp, hasta: T.eso, render: (t0) => <E3Blancos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["con el sol", T.sol, T.lunares, C.purpleLight],
      ["lunares", T.lunares, T.brillante, C.yellow],
      ["las condiciones", T.brillante, T.yp, C.cyan],
      ["blancos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.lluvia, T.llena, T.victoria, T.camara]}
  />
);
