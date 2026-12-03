import narracion from "../../guion/piernadormida/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cierre,
  Gancho,
  Hormigueo,
  Nervio,
  Peligro,
  T,
} from "./Escenas";

export const DURACION_PIERNADORMIDA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PiernaDormida: React.FC = () => (
  <Short
    carpeta="piernadormida"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.sientas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.sientas, hasta: T.realidad, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nervio", desde: T.realidad, hasta: T.vuelve, render: (t0) => <Nervio t0={t0} /> },
      { nombre: "Hormigueo", desde: T.vuelve, hasta: T.yp, render: (t0) => <Hormigueo t0={t0} /> },
      { nombre: "Peligro", desde: T.yp, hasta: T.eso, render: (t0) => <Peligro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Nervio aplastado", T.aplastas, T.vuelve, C.orange],
      ["Hormigueo", T.vuelve, T.yp, C.yellow],
    ]}
    tics={[0.6, T.aplastas, T.hormigueo]}
  />
);
