import narracion from "../../guion/vozmanana/narracion.json";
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
  Cuerdas,
  Gancho,
  Grave,
  Noche,
  Recuperar,
  T,
} from "./Escenas";

export const DURACION_VOZ_MANANA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VozManana: React.FC = () => (
  <Short
    carpeta="vozmanana"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.levantas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.levantas, hasta: T.cuerdas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cuerdas", desde: T.cuerdas, hasta: T.duermes, render: (t0) => <Cuerdas t0={t0} /> },
      { nombre: "Noche", desde: T.duermes, hasta: T.gruesas, render: (t0) => <Noche t0={t0} /> },
      { nombre: "Grave", desde: T.gruesas, hasta: T.recuperarla2, render: (t0) => <Grave t0={t0} /> },
      { nombre: "Recuperar", desde: T.recuperarla2, hasta: T.eso, render: (t0) => <Recuperar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Hinchadas y secas: vibran más lento", T.lento, T.moco, C.orange],
      ["Agua, vapor y tararear", T.tararea, T.eso, C.cyan],
    ]}
    tics={[0.6, T.hinchan, T.aspera]}
  />
);
