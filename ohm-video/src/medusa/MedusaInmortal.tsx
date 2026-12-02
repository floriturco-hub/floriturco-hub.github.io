import narracion from "../../guion/medusa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Celulas,
  Ciclo,
  Cierre,
  Clones,
  Gancho,
  Reversa,
  T,
} from "./Escenas";

export const DURACION_MEDUSA_INMORTAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MedusaInmortal: React.FC = () => (
  <Short
    carpeta="medusa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.milimetros, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.milimetros, hasta: T.polipo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ciclo", desde: T.polipo, hasta: T.turritopsis, render: (t0) => <Ciclo t0={t0} /> },
      { nombre: "Reversa", desde: T.turritopsis, hasta: T.nuevas, render: (t0) => <Reversa t0={t0} /> },
      { nombre: "Clones", desde: T.nuevas, hasta: T.celulas, render: (t0) => <Clones t0={t0} /> },
      { nombre: "Celulas", desde: T.celulas, hasta: T.asi, render: (t0) => <Celulas t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Vuelve a ser pólipo", T.polipo2, T.nuevas, C.purpleLight],
      ["Células que rejuvenecen", T.cria, T.asi, C.cyan],
    ]}
    tics={[0.6, T.polipo2, T.cria]}
  />
);
