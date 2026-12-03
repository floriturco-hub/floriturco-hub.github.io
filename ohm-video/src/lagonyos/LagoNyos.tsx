import narracion from "../../guion/lagonyos/narracion.json";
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
  Fondo,
  Gancho,
  Nube,
  Tubos,
  T,
} from "./Escenas";

export const DURACION_LAGONYOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const LagoNyos: React.FC = () => (
  <Short
    carpeta="lagonyos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.camerun, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.camerun, hasta: T.nyos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Fondo", desde: T.nyos, hasta: T.removio, render: (t0) => <Fondo t0={t0} /> },
      { nombre: "Nube", desde: T.removio, hasta: T.yp, render: (t0) => <Nube t0={t0} /> },
      { nombre: "Tubos", desde: T.yp, hasta: T.eso, render: (t0) => <Tubos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["CO₂ disuelto en el fondo", T.dioxido, T.removio, C.cyan],
      ["Nube de gas: sin oxígeno", T.oxigeno, T.yp, C.red],
    ]}
    tics={[0.6, T.gas, T.fuente]}
  />
);
