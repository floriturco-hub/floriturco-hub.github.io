import narracion from "../../guion/montanafrio/narracion.json";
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
  Expande,
  Gancho,
  Grados,
  Suelo,
  T,
} from "./Escenas";

export const DURACION_MONTANAFRIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MontanaFrio: React.FC = () => (
  <Short
    carpeta="montanafrio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.montana, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.montana, hasta: T.primero, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Suelo", desde: T.primero, hasta: T.segundo, render: (t0) => <Suelo t0={t0} /> },
      { nombre: "Expande", desde: T.segundo, hasta: T.yc, render: (t0) => <Expande t0={t0} /> },
      { nombre: "Grados", desde: T.yc, hasta: T.asi, render: (t0) => <Grados t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["El sol calienta el suelo, no el aire", T.suelo, T.segundo, C.yellow],
      ["El aire que sube se enfría", T.enfria, T.yc, C.cyan],
    ]}
    tics={[0.6, T.suelo, T.kilometro]}
  />
);
