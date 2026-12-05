import narracion from "../../guion/neptunovientos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Huracanes,
  E1Neptuno,
  E2Manchaoscu,
  E3Calorpropi,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_NEPTUNOVIENTOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const NeptunoVientos: React.FC = () => (
  <Short
    carpeta="neptunovientos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.huracanes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Huracanes", desde: T.huracanes, hasta: T.neptuno, render: (t0) => <E0Huracanes t0={t0} /> },
      { nombre: "E1Neptuno", desde: T.neptuno, hasta: T.voyager, render: (t0) => <E1Neptuno t0={t0} /> },
      { nombre: "E2Manchaoscu", desde: T.voyager, hasta: T.yp, render: (t0) => <E2Manchaoscu t0={t0} /> },
      { nombre: "E3Calorpropi", desde: T.yp, hasta: T.eso, render: (t0) => <E3Calorpropi t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["huracanes", T.huracanes, T.neptuno, C.purpleLight],
      ["Neptuno", T.neptuno, T.voyager, C.yellow],
      ["mancha oscura", T.voyager, T.yp, C.cyan],
      ["calor propio", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.trescientos, T.sonido, T.metano, T.interior]}
  />
);
