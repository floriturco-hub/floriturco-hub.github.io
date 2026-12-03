import narracion from "../../guion/carreteramusical/narracion.json";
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
  Desafinada,
  Gancho,
  Notas,
  Ranura,
  Velocidad,
  T,
} from "./Escenas";

export const DURACION_CARRETERAMUSICAL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CarreteraMusical: React.FC = () => (
  <Short
    carpeta="carreteramusical"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.carreteras, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.carreteras, hasta: T.ranuras, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ranura", desde: T.ranuras, hasta: T.juntas, render: (t0) => <Ranura t0={t0} /> },
      { nombre: "Notas", desde: T.juntas, hasta: T.diseno, render: (t0) => <Notas t0={t0} /> },
      { nombre: "Velocidad", desde: T.diseno, hasta: T.yp, render: (t0) => <Velocidad t0={t0} /> },
      { nombre: "Desafinada", desde: T.yp, hasta: T.asi, render: (t0) => <Desafinada t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ranuras juntas: nota aguda", T.juntas, T.melodia, C.yellow],
      ["Más rápido, sube de tono", T.sube, T.yp, C.cyan],
    ]}
    tics={[0.6, T.melodia, T.mal]}
  />
);
