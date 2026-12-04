import narracion from "../../guion/laganas/narracion.json";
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
  Dia,
  Gancho,
  Mezcla,
  Noche,
  T,
} from "./Escenas";

export const DURACION_LAGANAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Laganas: React.FC = () => (
  <Short
    carpeta="laganas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.despiertas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.despiertas, hasta: T.producen, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mezcla", desde: T.producen, hasta: T.parpadeas, render: (t0) => <Mezcla t0={t0} /> },
      { nombre: "Dia", desde: T.parpadeas, hasta: T.yp, render: (t0) => <Dia t0={t0} /> },
      { nombre: "Noche", desde: T.yp, hasta: T.eso, render: (t0) => <Noche t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["la costrita del ojo", T.despiertas, T.producen, C.orange],
      ["una mezcla protectora", T.producen, T.parpadeas, C.cyan],
      ["de día, el parpadeo barre", T.parpadeas, T.yp, C.yellow],
      ["de noche se acumula", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.costrita, T.atrapa, T.lagrimal, T.costra]}
  />
);
