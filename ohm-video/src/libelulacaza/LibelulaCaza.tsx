import narracion from "../../guion/libelulacaza/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Noeselleon,
  E1Lalibelula,
  E2Unmisil,
  E3Prehistori,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LIBELULACAZA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LibelulaCaza: React.FC = () => (
  <Short
    carpeta="libelulacaza"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.leon, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Noeselleon", desde: T.leon, hasta: T.libelula, render: (t0) => <E0Noeselleon t0={t0} /> },
      { nombre: "E1Lalibelula", desde: T.libelula, hasta: T.calcula, render: (t0) => <E1Lalibelula t0={t0} /> },
      { nombre: "E2Unmisil", desde: T.calcula, hasta: T.yp, render: (t0) => <E2Unmisil t0={t0} /> },
      { nombre: "E3Prehistori", desde: T.yp, hasta: T.eso, render: (t0) => <E3Prehistori t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no es el león", T.leon, T.libelula, C.purpleLight],
      ["la libélula", T.libelula, T.calcula, C.yellow],
      ["un misil", T.calcula, T.yp, C.cyan],
      ["prehistóricas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.tiburon, T.lentes, T.atras, T.setenta]}
  />
);
