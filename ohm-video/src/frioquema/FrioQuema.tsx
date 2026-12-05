import narracion from "../../guion/frioquema/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Ardor,
  E1Nerviosdel,
  E2Cristales,
  E3Hieloseco,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_FRIOQUEMA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FrioQuema: React.FC = () => (
  <Short
    carpeta="frioquema"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.rato, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Ardor", desde: T.rato, hasta: T.piel, render: (t0) => <E0Ardor t0={t0} /> },
      { nombre: "E1Nerviosdel", desde: T.piel, hasta: T.cristales, render: (t0) => <E1Nerviosdel t0={t0} /> },
      { nombre: "E2Cristales", desde: T.cristales, hasta: T.yp, render: (t0) => <E2Cristales t0={t0} /> },
      { nombre: "E3Hieloseco", desde: T.yp, hasta: T.eso, render: (t0) => <E3Hieloseco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["ardor", T.rato, T.piel, C.purpleLight],
      ["nervios del dolor", T.piel, T.cristales, C.yellow],
      ["cristales", T.cristales, T.yp, C.cyan],
      ["hielo seco", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.ardor, T.alarma, T.congelacion, T.segundos]}
  />
);
