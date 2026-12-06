import narracion from "../../guion/stopoctagono/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ocholados,
  E1Maslados,
  E2Laordenmas,
  E3Pinturaroj,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_STOPOCTAGONO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const StopOctagono: React.FC = () => (
  <Short
    carpeta="stopoctagono"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.triangulos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ocholados", desde: T.triangulos, hasta: T.veinte, render: (t0) => <E0Ocholados t0={t0} /> },
      { nombre: "E1Maslados", desde: T.veinte, hasta: T.tren, render: (t0) => <E1Maslados t0={t0} /> },
      { nombre: "E2Laordenmas", desde: T.tren, hasta: T.yp, render: (t0) => <E2Laordenmas t0={t0} /> },
      { nombre: "E3Pinturaroj", desde: T.yp, hasta: T.eso, render: (t0) => <E3Pinturaroj t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ocho lados", T.triangulos, T.veinte, C.purpleLight],
      ["más lados", T.veinte, T.tren, C.yellow],
      ["la orden más importante", T.tren, T.yp, C.cyan],
      ["pintura roja", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.lados, T.peligro, T.nieve, T.sol]}
  />
);
