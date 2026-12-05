import narracion from "../../guion/malaltura/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Mismooxige,
  E1Menospresi,
  E2Maldealtur,
  E3Adaptados,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MALALTURA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MalAltura: React.FC = () => (
  <Short
    carpeta="malaltura"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cuatro, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Mismooxige", desde: T.cuatro, hasta: T.presion, render: (t0) => <E0Mismooxige t0={t0} /> },
      { nombre: "E1Menospresi", desde: T.presion, hasta: T.sangre, render: (t0) => <E1Menospresi t0={t0} /> },
      { nombre: "E2Maldealtur", desde: T.sangre, hasta: T.yp, render: (t0) => <E2Maldealtur t0={t0} /> },
      { nombre: "E3Adaptados", desde: T.yp, hasta: T.eso, render: (t0) => <E3Adaptados t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["mismo oxígeno", T.cuatro, T.presion, C.purpleLight],
      ["menos presión", T.presion, T.sangre, C.yellow],
      ["mal de altura", T.sangre, T.yp, C.cyan],
      ["adaptados", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.playa, T.cuarenta, T.globulos, T.miles]}
  />
);
