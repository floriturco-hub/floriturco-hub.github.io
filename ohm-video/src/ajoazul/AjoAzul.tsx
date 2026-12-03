import narracion from "../../guion/ajoazul/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Anillos,
  Azufre,
  Bucle,
  Cierre,
  Gancho,
  Laba,
  T,
} from "./Escenas";

export const DURACION_AJOAZUL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AjoAzul: React.FC = () => (
  <Short
    carpeta="ajoazul"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.vinagre, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.vinagre, hasta: T.moho, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Azufre", desde: T.moho, hasta: T.anillos, render: (t0) => <Azufre t0={t0} /> },
      { nombre: "Anillos", desde: T.anillos, hasta: T.yp, render: (t0) => <Anillos t0={t0} /> },
      { nombre: "Laba", desde: T.yp, hasta: T.eso, render: (t0) => <Laba t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Azufre + aminoácidos", T.azufre, T.anillos, C.yellow],
      ["Ajo Laba", T.china, T.eso, C.cyan],
    ]}
    tics={[0.6, T.roja, T.jade]}
  />
);
