import narracion from "../../guion/fugu/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bacterias,
  Bucle,
  Cierre,
  Gancho,
  Licencia,
  Veneno,
  T,
} from "./Escenas";

export const DURACION_FUGU_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Fugu: React.FC = () => (
  <Short
    carpeta="fugu"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.japon, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.japon, hasta: T.globo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Veneno", desde: T.globo, hasta: T.licencia, render: (t0) => <Veneno t0={t0} /> },
      { nombre: "Licencia", desde: T.licencia, hasta: T.yp, render: (t0) => <Licencia t0={t0} /> },
      { nombre: "Bacterias", desde: T.yp, hasta: T.eso, render: (t0) => <Bacterias t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Bloquea los nervios", T.bloquea, T.licencia, C.red],
      ["Sin bacterias, sin veneno", T.controlada, T.eso, C.cyan],
    ]}
    tics={[0.6, T.bloquea, T.inofensivo]}
  />
);
