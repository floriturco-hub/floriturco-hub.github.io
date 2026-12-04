import narracion from "../../guion/burbujacolores/narracion.json";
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
  Grosor,
  Negro,
  Reflejos,
  Suman,
  T,
} from "./Escenas";

export const DURACION_BURBUJACOLORES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BurbujaColores: React.FC = () => (
  <Short
    carpeta="burbujacolores"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.burbuja, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.burbuja, hasta: T.pared, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Reflejos", desde: T.pared, hasta: T.reflejos, render: (t0) => <Reflejos t0={t0} /> },
      { nombre: "Suman", desde: T.reflejos, hasta: T.depende, render: (t0) => <Suman t0={t0} /> },
      { nombre: "Grosor", desde: T.depende, hasta: T.yp, render: (t0) => <Grosor t0={t0} /> },
      { nombre: "Negro", desde: T.yp, hasta: T.eso, render: (t0) => <Negro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["jabón transparente", T.burbuja, T.pared, C.purple],
      ["dos reflejos", T.pared, T.reflejos, C.cyan],
      ["suman o se cancelan", T.reflejos, T.depende, C.yellow],
      ["el grosor manda", T.depende, T.yp, C.orange],
      ["manchas negras", T.yp, T.eso, C.grey],
    ]}
    tics={[0.6, T.brilla, T.rebota, T.suman, T.cambia, T.negras]}
  />
);
