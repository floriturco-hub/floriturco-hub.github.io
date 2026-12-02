import narracion from "../../guion/concretoromano/narracion.json";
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
  Mezcla,
  Misterio,
  Repara,
  T,
} from "./Escenas";

export const DURACION_CONCRETO_ROMANO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ConcretoRomano: React.FC = () => (
  <Short
    carpeta="concretoromano"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.panteon, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.panteon, hasta: T.romanos, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mezcla", desde: T.romanos, hasta: T.misterio, render: (t0) => <Mezcla t0={t0} /> },
      { nombre: "Misterio", desde: T.misterio, hasta: T.superpoder2, render: (t0) => <Misterio t0={t0} /> },
      { nombre: "Repara", desde: T.superpoder2, hasta: T.eso, render: (t0) => <Repara t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Cal + ceniza volcánica", T.ceniza, T.misterio, C.yellow],
      ["Se repara solo", T.rellena, T.eso, C.cyan],
    ]}
    tics={[0.6, T.minerales, T.endurece]}
  />
);
