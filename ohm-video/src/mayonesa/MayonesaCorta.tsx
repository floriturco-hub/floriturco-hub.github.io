import narracion from "../../guion/mayonesa/narracion.json";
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
  Emulsion,
  Gancho,
  Lecitina,
  Rompe,
  Salvar,
  T,
} from "./Escenas";

export const DURACION_MAYONESA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MayonesaCorta: React.FC = () => (
  <Short
    carpeta="mayonesa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.batiendo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.batiendo, hasta: T.emulsion, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Emulsion", desde: T.emulsion, hasta: T.lecitina, render: (t0) => <Emulsion t0={t0} /> },
      { nombre: "Lecitina", desde: T.lecitina, hasta: T.rapido, render: (t0) => <Lecitina t0={t0} /> },
      { nombre: "Rompe", desde: T.rapido, hasta: T.como2, render: (t0) => <Rompe t0={t0} /> },
      { nombre: "Salvar", desde: T.como2, hasta: T.ya, render: (t0) => <Salvar t0={t0} /> },
      { nombre: "Cierre", desde: T.ya, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Emulsión", T.emulsion, T.lecitina, C.yellow],
      ["Lecitina de la yema", T.lecitina, T.rapido, C.cyan],
    ]}
    tics={[0.6, T.rompe, T.batir]}
  />
);
