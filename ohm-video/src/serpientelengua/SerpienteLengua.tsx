import narracion from "../../guion/serpientelengua/narracion.json";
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
  Estereo,
  Gancho,
  Olfato,
  Organo,
  T,
} from "./Escenas";

export const DURACION_SERPIENTELENGUA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SerpienteLengua: React.FC = () => (
  <Short
    carpeta="serpientelengua"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.serpiente, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.serpiente, hasta: T.huele, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Olfato", desde: T.huele, hasta: T.organo, render: (t0) => <Olfato t0={t0} /> },
      { nombre: "Organo", desde: T.organo, hasta: T.yp, render: (t0) => <Organo t0={t0} /> },
      { nombre: "Estereo", desde: T.yp, hasta: T.eso, render: (t0) => <Estereo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no es una amenaza", T.serpiente, T.huele, C.yellow],
      ["huele con la lengua", T.huele, T.organo, C.cyan],
      ["el órgano de Jacobson", T.organo, T.yp, C.purple],
      ["olfato en estéreo", T.yp, T.eso, C.orange],
    ]}
    tics={[0.6, T.amenazar, T.atrapa, T.jacobson, T.izquierda]}
  />
);
