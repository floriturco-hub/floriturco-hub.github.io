import narracion from "../../guion/delfinrosado/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cicatrices,
  Cierre,
  Gancho,
  Gris,
  Leyenda,
  T,
} from "./Escenas";

export const DURACION_DELFINROSADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DelfinRosado: React.FC = () => (
  <Short
    carpeta="delfinrosado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.amazonia, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.amazonia, hasta: T.boto, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Gris", desde: T.boto, hasta: T.cicatrices, render: (t0) => <Gris t0={t0} /> },
      { nombre: "Cicatrices", desde: T.cicatrices, hasta: T.yl, render: (t0) => <Cicatrices t0={t0} /> },
      { nombre: "Leyenda", desde: T.yl, hasta: T.eso, render: (t0) => <Leyenda t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Piel fina con muchos vasos", T.vasos, T.cicatrices, C.cyan],
      ["Las cicatrices sanan rosadas", T.herida, T.yl, C.yellow],
    ]}
    tics={[0.6, T.anos, T.hombre]}
  />
);
