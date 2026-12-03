import narracion from "../../guion/shinkansenpajaro/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Buho,
  Cierre,
  Gancho,
  Martin,
  Nariz,
  Tunel,
  T,
} from "./Escenas";

export const DURACION_SHINKANSENPAJARO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ShinkansenPajaro: React.FC = () => (
  <Short
    carpeta="shinkansenpajaro"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.bala, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.bala, hasta: T.tunel, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tunel", desde: T.tunel, hasta: T.ingeniero, render: (t0) => <Tunel t0={t0} /> },
      { nombre: "Martin", desde: T.ingeniero, hasta: T.desaparecio, render: (t0) => <Martin t0={t0} /> },
      { nombre: "Nariz", desde: T.desaparecio, hasta: T.yp, render: (t0) => <Nariz t0={t0} /> },
      { nombre: "Buho", desde: T.yp, hasta: T.eso, render: (t0) => <Buho t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Estruendo al salir del túnel", T.estruendo, T.ingeniero, C.yellow],
      ["Pico de martín pescador", T.martin, T.yp, C.cyan],
    ]}
    tics={[0.6, T.estruendo, T.plumas]}
  />
);
