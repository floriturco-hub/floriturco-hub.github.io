import narracion from "../../guion/plumamartillo/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aire,
  Apolo,
  Bucle,
  Cierre,
  Compensan,
  Galileo,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_PLUMA_MARTILLO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PlumaMartillo: React.FC = () => (
  <Short
    carpeta="plumamartillo"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.martillo, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.martillo, hasta: T.tierra, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Aire", desde: T.tierra, hasta: T.cuatrocientos, render: (t0) => <Aire t0={t0} /> },
      { nombre: "Galileo", desde: T.cuatrocientos, hasta: T.pesado, render: (t0) => <Galileo t0={t0} /> },
      { nombre: "Compensan", desde: T.pesado, hasta: T.luna2, render: (t0) => <Compensan t0={t0} /> },
      { nombre: "Apolo", desde: T.luna2, hasta: T.eso, render: (t0) => <Apolo t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Sin aire, todo cae igual", T.juntos, T.luna2, C.cyan],
      ["Llegaron juntos", T.tiempo2, T.eso, C.yellow],
    ]}
    tics={[0.6, T.igual, T.tiempo2]}
  />
);
