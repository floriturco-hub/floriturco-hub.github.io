import narracion from "../../guion/renosojos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Capa,
  Cierre,
  Fibras,
  Gancho,
  Ultravioleta,
  T,
} from "./Escenas";

export const DURACION_RENOSOJOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RenosOjos: React.FC = () => (
  <Short
    carpeta="renosojos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.renos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.renos, hasta: T.retina, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Capa", desde: T.retina, hasta: T.presion, render: (t0) => <Capa t0={t0} /> },
      { nombre: "Fibras", desde: T.presion, hasta: T.yp, render: (t0) => <Fibras t0={t0} /> },
      { nombre: "Ultravioleta", desde: T.yp, hasta: T.eso, render: (t0) => <Ultravioleta t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Capa reflectante", T.retina, T.presion, C.yellow],
      ["Fibras apretadas: azul", T.apretadas, T.yp, C.cyan],
    ]}
    tics={[0.6, T.azul, T.ultravioleta]}
  />
);
