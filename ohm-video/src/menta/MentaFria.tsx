import narracion from "../../guion/menta/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Agua,
  Bucle,
  Chile,
  Cierre,
  Gancho,
  Mentol,
  Sensor,
  T,
} from "./Escenas";

export const DURACION_MENTA_FRIA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MentaFria: React.FC = () => (
  <Short
    carpeta="menta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.masticas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.masticas, hasta: T.nervios, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Sensor", desde: T.nervios, hasta: T.mentol, render: (t0) => <Sensor t0={t0} /> },
      { nombre: "Mentol", desde: T.mentol, hasta: T.engano, render: (t0) => <Mentol t0={t0} /> },
      { nombre: "Chile", desde: T.engano, hasta: T.agua2, render: (t0) => <Chile t0={t0} /> },
      { nombre: "Agua", desde: T.agua2, hasta: T.eso, render: (t0) => <Agua t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El mentol engaña al sensor del frío", T.encaja, T.engano, C.cyan],
      ["Con mentol, el agua se siente helada", T.helada2, T.eso, C.cyan],
    ]}
    tics={[0.6, T.encaja, T.helada2]}
  />
);
