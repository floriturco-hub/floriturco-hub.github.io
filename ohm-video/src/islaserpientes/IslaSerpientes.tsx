import narracion from "../../guion/islaserpientes/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Atrapadas,
  Bucle,
  Caza,
  Cierre,
  Gancho,
  Veneno,
  T,
} from "./Escenas";

export const DURACION_ISLASERPIENTES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const IslaSerpientes: React.FC = () => (
  <Short
    carpeta="islaserpientes"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.brasil, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.brasil, hasta: T.queimada, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Atrapadas", desde: T.queimada, hasta: T.suelo, render: (t0) => <Atrapadas t0={t0} /> },
      { nombre: "Caza", desde: T.suelo, hasta: T.yp, render: (t0) => <Caza t0={t0} /> },
      { nombre: "Veneno", desde: T.yp, hasta: T.eso, render: (t0) => <Veneno t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Atrapadas al subir el mar", T.atrapadas, T.suelo, C.cyan],
      ["Veneno de segundos", T.segundos, T.eso, C.red],
    ]}
    tics={[0.6, T.aislada, T.segundos]}
  />
);
