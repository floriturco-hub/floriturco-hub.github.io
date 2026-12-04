import narracion from "../../guion/voyagerdisco/narracion.json";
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
  Contenido,
  Gancho,
  Lejos,
  Tapa,
  Tiempo,
  T,
} from "./Escenas";

export const DURACION_VOYAGERDISCO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const VoyagerDisco: React.FC = () => (
  <Short
    carpeta="voyagerdisco"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.n1977, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.n1977, hasta: T.guarda, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Contenido", desde: T.guarda, hasta: T.tapa, render: (t0) => <Contenido t0={t0} /> },
      { nombre: "Tapa", desde: T.tapa, hasta: T.burbuja, render: (t0) => <Tapa t0={t0} /> },
      { nombre: "Lejos", desde: T.burbuja, hasta: T.yp, render: (t0) => <Lejos t0={t0} /> },
      { nombre: "Tiempo", desde: T.yp, hasta: T.eso, render: (t0) => <Tiempo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["un disco de oro", T.n1977, T.guarda, C.yellow],
      ["qué guarda", T.guarda, T.tapa, C.cyan],
      ["instrucciones y mapa", T.tapa, T.burbuja, C.purple],
      ["lo más lejano", T.burbuja, T.yp, C.orange],
      ["40.000 años", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.disco, T.saludos, T.pulsares, T.lejano, T.cuarenta]}
  />
);
