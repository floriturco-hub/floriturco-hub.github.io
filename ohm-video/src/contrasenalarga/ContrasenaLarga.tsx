import narracion from "../../guion/contrasenalarga/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Simbolosof,
  E1Lalongitud,
  E2Facilderec,
  E3Horasvssig,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_CONTRASENALARGA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ContrasenaLarga: React.FC = () => (
  <Short
    carpeta="contrasenalarga"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.simbolos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Simbolosof", desde: T.simbolos, hasta: T.millones, render: (t0) => <E0Simbolosof t0={t0} /> },
      { nombre: "E1Lalongitud", desde: T.millones, hasta: T.ocho, render: (t0) => <E1Lalongitud t0={t0} /> },
      { nombre: "E2Facilderec", desde: T.ocho, hasta: T.yp, render: (t0) => <E2Facilderec t0={t0} /> },
      { nombre: "E3Horasvssig", desde: T.yp, hasta: T.eso, render: (t0) => <E3Horasvssig t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["símbolos o frase", T.simbolos, T.millones, C.purpleLight],
      ["la longitud", T.millones, T.ocho, C.yellow],
      ["fácil de recordar", T.ocho, T.yp, C.cyan],
      ["horas vs siglos", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.frase, T.multiplica, T.famosa, T.siglos]}
  />
);
