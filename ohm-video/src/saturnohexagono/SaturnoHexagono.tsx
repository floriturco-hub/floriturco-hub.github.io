import narracion from "../../guion/saturnohexagono/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Seislados,
  E1Lassondas,
  E2Ondas,
  E3Azuladorad,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_SATURNOHEXAGONO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SaturnoHexagono: React.FC = () => (
  <Short
    carpeta="saturnohexagono"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.polo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Seislados", desde: T.polo, hasta: T.voyager, render: (t0) => <E0Seislados t0={t0} /> },
      { nombre: "E1Lassondas", desde: T.voyager, hasta: T.chorro, render: (t0) => <E1Lassondas t0={t0} /> },
      { nombre: "E2Ondas", desde: T.chorro, hasta: T.yp, render: (t0) => <E2Ondas t0={t0} /> },
      { nombre: "E3Azuladorad", desde: T.yp, hasta: T.eso, render: (t0) => <E3Azuladorad t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["seis lados", T.polo, T.voyager, C.purpleLight],
      ["las sondas", T.voyager, T.chorro, C.yellow],
      ["ondas", T.chorro, T.yp, C.cyan],
      ["azul a dorado", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.tierras, T.trescientos, T.tanque, T.verano]}
  />
);
