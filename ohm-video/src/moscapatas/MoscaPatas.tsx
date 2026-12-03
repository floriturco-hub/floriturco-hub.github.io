import narracion from "../../guion/moscapatas/narracion.json";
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
  Escupe,
  Gancho,
  Limpieza,
  Pies,
  T,
} from "./Escenas";

export const DURACION_MOSCAPATAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MoscaPatas: React.FC = () => (
  <Short
    carpeta="moscapatas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.posa, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.posa, hasta: T.saborean, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Pies", desde: T.saborean, hasta: T.ensucian, render: (t0) => <Pies t0={t0} /> },
      { nombre: "Limpieza", desde: T.ensucian, hasta: T.yp, render: (t0) => <Limpieza t0={t0} /> },
      { nombre: "Escupe", desde: T.yp, hasta: T.eso, render: (t0) => <Escupe t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Saborea con los pies", T.saborean, T.ensucian, C.cyan],
      ["Limpieza en orden", T.limpiarlas, T.yp, C.yellow],
    ]}
    tics={[0.6, T.sensores, T.delanteras, T.saliva]}
  />
);
