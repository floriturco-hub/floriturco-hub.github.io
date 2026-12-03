import narracion from "../../guion/fuegogriego/narracion.json";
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
  Gancho,
  Lanzallamas,
  Receta,
  Secreto,
  T,
} from "./Escenas";

export const DURACION_FUEGOGRIEGO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FuegoGriego: React.FC = () => (
  <Short
    carpeta="fuegogriego"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.trescientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.trescientos, hasta: T.llamaba, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lanzallamas", desde: T.llamaba, hasta: T.petroleo, render: (t0) => <Lanzallamas t0={t0} /> },
      { nombre: "Receta", desde: T.petroleo, hasta: T.yp, render: (t0) => <Receta t0={t0} /> },
      { nombre: "Secreto", desde: T.yp, hasta: T.eso, render: (t0) => <Secreto t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Arde en el agua", T.flotando, T.petroleo, C.orange],
      ["Secreto de Estado", T.formula, T.eso, C.purple],
    ]}
    tics={[0.6, T.tubos, T.extendia, T.cayo]}
  />
);
