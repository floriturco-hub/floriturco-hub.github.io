import narracion from "../../guion/bolitapa/narracion.json";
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
  Gancho,
  Otro,
  Seguridad,
  T,
} from "./Escenas";

export const DURACION_BOLITAPA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const BoliTapa: React.FC = () => (
  <Short
    carpeta="bolitapa"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tapas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.tapas, hasta: T.respire, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Seguridad", desde: T.respire, hasta: T.yp, render: (t0) => <Seguridad t0={t0} /> },
      { nombre: "Otro", desde: T.yp, hasta: T.eso, render: (t0) => <Otro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Seguridad", T.seguridad, T.yp, C.cyan],
      ["El otro agujero", T.diminuto, T.eso, C.yellow],
    ]}
    tics={[0.6, T.seguridad, T.salir]}
  />
);
