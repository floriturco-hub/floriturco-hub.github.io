import narracion from "../../guion/zurdos/narracion.json";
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
  Cuevas,
  Deportes,
  Gancho,
  Ventaja,
  T,
} from "./Escenas";

export const DURACION_ZURDOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Zurdos: React.FC = () => (
  <Short
    carpeta="zurdos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.diez, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.diez, hasta: T.pinturas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Cuevas", desde: T.pinturas, hasta: T.diestro, render: (t0) => <Cuevas t0={t0} /> },
      { nombre: "Ventaja", desde: T.diestro, hasta: T.yp, render: (t0) => <Ventaja t0={t0} /> },
      { nombre: "Deportes", desde: T.yp, hasta: T.eso, render: (t0) => <Deportes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Genes + azar", T.genes, T.diestro, C.cyan],
      ["Ventaja por ser minoría", T.inesperados, T.yp, C.yellow],
    ]}
    tics={[0.6, T.inesperados, T.mejores]}
  />
);
