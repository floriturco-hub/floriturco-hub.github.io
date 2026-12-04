import narracion from "../../guion/biciequilibrio/narracion.json";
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
  Giro,
  Horquilla,
  Manubrio,
  Science,
  T,
} from "./Escenas";

export const DURACION_BICIEQUILIBRIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BiciEquilibrio: React.FC = () => (
  <Short
    carpeta="biciequilibrio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.parada, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.parada, hasta: T.efecto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Giro", desde: T.efecto, hasta: T.truco, render: (t0) => <Giro t0={t0} /> },
      { nombre: "Manubrio", desde: T.truco, hasta: T.inclinacion, render: (t0) => <Manubrio t0={t0} /> },
      { nombre: "Horquilla", desde: T.inclinacion, hasta: T.yp, render: (t0) => <Horquilla t0={t0} /> },
      { nombre: "Science", desde: T.yp, hasta: T.eso, render: (t0) => <Science t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["parada se cae", T.parada, T.efecto, C.yellow],
      ["no son las ruedas", T.efecto, T.truco, C.cyan],
      ["el manubrio corrige", T.truco, T.inclinacion, C.orange],
      ["la horquilla", T.inclinacion, T.yp, C.yellow],
      ["2011", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.enseguida, T.principal, T.manubrio, T.reparte, T.mantenia]}
  />
);
