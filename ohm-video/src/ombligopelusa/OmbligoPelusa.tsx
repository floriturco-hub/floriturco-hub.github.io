import narracion from "../../guion/ombligopelusa/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Afeito,
  Analisis,
  Bucle,
  Cierre,
  Embudo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_OMBLIGOPELUSA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OmbligoPelusa: React.FC = () => (
  <Short
    carpeta="ombligopelusa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.bolita, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.bolita, hasta: T.steinhauser, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Analisis", desde: T.steinhauser, hasta: T.pq, render: (t0) => <Analisis t0={t0} /> },
      { nombre: "Embudo", desde: T.pq, hasta: T.yp, render: (t0) => <Embudo t0={t0} /> },
      { nombre: "Afeito", desde: T.yp, hasta: T.eso, render: (t0) => <Afeito t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Fibras de la ropa", T.fibras, T.pq, C.cyan],
      ["Vello en espiral", T.circulos, T.yp, C.yellow],
    ]}
    tics={[0.6, T.embudo, T.desaparecio]}
  />
);
