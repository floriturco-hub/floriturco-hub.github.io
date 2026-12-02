import narracion from "../../guion/ronroneo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Almohadillas,
  Bucle,
  Cierre,
  Gancho,
  Problema,
  Teoria,
  Viena,
  T,
} from "./Escenas";

export const DURACION_RONRONEO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Ronroneo: React.FC = () => (
  <Short
    carpeta="ronroneo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.motorcito, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.motorcito, hasta: T.viena, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Teoria", desde: T.viena, hasta: T.problema, render: (t0) => <Teoria t0={t0} /> },
      { nombre: "Problema", desde: T.problema, hasta: T.viena2, render: (t0) => <Problema t0={t0} /> },
      { nombre: "Viena", desde: T.viena2, hasta: T.almohadillas, render: (t0) => <Viena t0={t0} /> },
      { nombre: "Almohadillas", desde: T.almohadillas, hasta: T.asi, render: (t0) => <Almohadillas t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ronronearon solas, sin músculos", T.solas, T.almohadillas, C.yellow],
      ["Almohadillas: vibran lento", T.lento, T.asi, C.yellow],
    ]}
    tics={[0.6, T.diminuta, T.solas]}
  />
);
