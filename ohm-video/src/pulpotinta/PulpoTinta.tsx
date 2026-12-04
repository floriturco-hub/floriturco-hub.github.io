import narracion from "../../guion/pulpotinta/narracion.json";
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
  Cocina,
  Doble,
  Gancho,
  Irrita,
  Melanina,
  T,
} from "./Escenas";

export const DURACION_PULPOTINTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PulpoTinta: React.FC = () => (
  <Short
    carpeta="pulpotinta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cuando, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cuando, hasta: T.melanina, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Melanina", desde: T.melanina, hasta: T.tapa, render: (t0) => <Melanina t0={t0} /> },
      { nombre: "Doble", desde: T.tapa, hasta: T.ademas, render: (t0) => <Doble t0={t0} /> },
      { nombre: "Irrita", desde: T.ademas, hasta: T.yp, render: (t0) => <Irrita t0={t0} /> },
      { nombre: "Cocina", desde: T.yp, hasta: T.eso, render: (t0) => <Cocina t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["nube negra", T.cuando, T.melanina, C.purple],
      ["melanina", T.melanina, T.tapa, C.grey],
      ["un doble falso", T.tapa, T.ademas, C.cyan],
      ["arde y confunde", T.ademas, T.yp, C.orange],
      ["pasta negra", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.nube, T.melanina, T.ataca, T.olfato, T.pasta]}
  />
);
