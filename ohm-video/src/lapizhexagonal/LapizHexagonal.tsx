import narracion from "../../guion/lapizhexagonal/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Seiscaras,
  E1Norueda,
  E2Tresdedos,
  E3Unpanal,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_LAPIZHEXAGONAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LapizHexagonal: React.FC = () => (
  <Short
    carpeta="lapizhexagonal"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.madera, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Seiscaras", desde: T.madera, hasta: T.rueda, render: (t0) => <E0Seiscaras t0={t0} /> },
      { nombre: "E1Norueda", desde: T.rueda, hasta: T.dedos, render: (t0) => <E1Norueda t0={t0} /> },
      { nombre: "E2Tresdedos", desde: T.dedos, hasta: T.yp, render: (t0) => <E2Tresdedos t0={t0} /> },
      { nombre: "E3Unpanal", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unpanal t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["seis caras", T.madera, T.rueda, C.purpleLight],
      ["no rueda", T.rueda, T.dedos, C.yellow],
      ["tres dedos", T.dedos, T.yp, C.cyan],
      ["un panal", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.boligrafos, T.detiene, T.ninos, T.tabla]}
  />
);
