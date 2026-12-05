import narracion from "../../guion/avionsustentacion/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Trescienta,
  E1Lasalas,
  E2Newton,
  E3Elmito,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_AVIONSUSTENTACION_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AvionSustentacion: React.FC = () => (
  <Short
    carpeta="avionsustentacion"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.pasajeros, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Trescienta", desde: T.pasajeros, hasta: T.alas, render: (t0) => <E0Trescienta t0={t0} /> },
      { nombre: "E1Lasalas", desde: T.alas, hasta: T.newton, render: (t0) => <E1Lasalas t0={t0} /> },
      { nombre: "E2Newton", desde: T.newton, hasta: T.yp, render: (t0) => <E2Newton t0={t0} /> },
      { nombre: "E3Elmito", desde: T.yp, hasta: T.eso, render: (t0) => <E3Elmito t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["trescientas toneladas", T.pasajeros, T.alas, C.purpleLight],
      ["las alas", T.alas, T.newton, C.yellow],
      ["Newton", T.newton, T.yp, C.cyan],
      ["el mito", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.toneladas, T.abajo, T.motores, T.antes]}
  />
);
