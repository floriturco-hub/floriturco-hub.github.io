import narracion from "../../guion/relojarena/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agua,
  Arcos,
  Bucle,
  Cierre,
  Constante,
  Gancho,
  Silos,
  T,
} from "./Escenas";

export const DURACION_RELOJ_ARENA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RelojArena: React.FC = () => (
  <Short
    carpeta="relojarena"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tanque, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.tanque, hasta: T.encima, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Agua", desde: T.encima, hasta: T.distinta, render: (t0) => <Agua t0={t0} /> },
      { nombre: "Arcos", desde: T.distinta, hasta: T.constante, render: (t0) => <Arcos t0={t0} /> },
      { nombre: "Constante", desde: T.constante, hasta: T.silos2, render: (t0) => <Constante t0={t0} /> },
      { nombre: "Silos", desde: T.silos2, hasta: T.eso, render: (t0) => <Silos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Arcos: el peso va a las paredes", T.paredes, T.constante, C.orange],
      ["Mucha fuerza en las paredes", T.fuerza, T.eso, C.red],
    ]}
    tics={[0.6, T.paredes, T.revientan]}
  />
);
