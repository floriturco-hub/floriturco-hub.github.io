import narracion from "../../guion/orejascalientes/narracion.json";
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
  Dicho,
  Emociones,
  Gancho,
  Radiador,
  T,
} from "./Escenas";

export const DURACION_OREJASCALIENTES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OrejasCalientes: React.FC = () => (
  <Short
    carpeta="orejascalientes"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dicen, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dicen, hasta: T.piel, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Radiador", desde: T.piel, hasta: T.emociones, render: (t0) => <Radiador t0={t0} /> },
      { nombre: "Emociones", desde: T.emociones, hasta: T.yp, render: (t0) => <Emociones t0={t0} /> },
      { nombre: "Dicho", desde: T.yp, hasta: T.eso, render: (t0) => <Dicho t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Radiadores", T.piel, T.emociones, C.orange],
      ["Adrenalina", T.adrenalina, T.yp, C.red],
    ]}
    tics={[0.6, T.radiadores, T.adrenalina]}
  />
);
