import narracion from "../../guion/pelobrazos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Cejas,
  Ciclo,
  Cierre,
  Gancho,
  Genes,
  Tiempos,
  T,
} from "./Escenas";

export const DURACION_PELOBRAZOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PeloBrazos: React.FC = () => (
  <Short
    carpeta="pelobrazos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cabeza, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cabeza, hasta: T.cada, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ciclo", desde: T.cada, hasta: T.siete, render: (t0) => <Ciclo t0={t0} /> },
      { nombre: "Tiempos", desde: T.siete, hasta: T.duracion, render: (t0) => <Tiempos t0={t0} /> },
      { nombre: "Genes", desde: T.duracion, hasta: T.yp, render: (t0) => <Genes t0={t0} /> },
      { nombre: "Cejas", desde: T.yp, hasta: T.eso, render: (t0) => <Cejas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["largo aquí, corto allá", T.cabeza, T.cada, C.orange],
      ["crece, para y se cae", T.cada, T.siete, C.yellow],
      ["años contra meses", T.siete, T.duracion, C.cyan],
      ["lo dicen tus genes", T.duracion, T.yp, C.orange],
      ["cuatro meses", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.cortito, T.detiene, T.hacerse, T.genes, T.cuatro]}
  />
);
