import narracion from "../../guion/solblanco/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aire,
  Atardecer,
  Bucle,
  Cierre,
  Colores,
  Gancho,
  Verdes,
  T,
} from "./Escenas";

export const DURACION_SOLBLANCO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const SolBlanco: React.FC = () => (
  <Short
    carpeta="solblanco"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.dibujamos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.dibujamos, hasta: T.emite, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Colores", desde: T.emite, hasta: T.atmosfera, render: (t0) => <Colores t0={t0} /> },
      { nombre: "Aire", desde: T.atmosfera, hasta: T.atardecer, render: (t0) => <Aire t0={t0} /> },
      { nombre: "Atardecer", desde: T.atardecer, hasta: T.yp, render: (t0) => <Atardecer t0={t0} /> },
      { nombre: "Verdes", desde: T.yp, hasta: T.eso, render: (t0) => <Verdes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no es amarillo", T.dibujamos, T.emite, C.yellow],
      ["todos los colores", T.emite, T.atmosfera, C.purple],
      ["el aire roba el azul", T.atmosfera, T.atardecer, C.cyan],
      ["atardecer y espacio", T.atardecer, T.yp, C.orange],
      ["¿estrellas verdes?", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.blanco, T.juntos, T.dispersa, T.naranja, T.demas]}
  />
);
