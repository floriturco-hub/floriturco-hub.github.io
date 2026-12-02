import narracion from "../../guion/dejavu/narracion.json";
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
  Jovenes,
  Lab,
  Nombre,
  Parecido,
  T,
} from "./Escenas";

export const DURACION_DEJA_VU_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const DejaVu: React.FC = () => (
  <Short
    carpeta="dejavu"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.lugar, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.lugar, hasta: T.deja, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Nombre", desde: T.deja, hasta: T.ideas, render: (t0) => <Nombre t0={t0} /> },
      { nombre: "Parecido", desde: T.ideas, hasta: T.jovenes, render: (t0) => <Parecido t0={t0} /> },
      { nombre: "Jovenes", desde: T.jovenes, hasta: T.laboratorio2, render: (t0) => <Jovenes t0={t0} /> },
      { nombre: "Lab", desde: T.laboratorio2, hasta: T.asi, render: (t0) => <Lab t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Te suena, pero no sabes de qué", T.encontrar, T.jovenes, C.purpleLight],
      ["Misma distribución, otros objetos", T.objetos, T.asi, C.yellow],
    ]}
    tics={[0.6, T.estuviste, T.familiaridad]}
  />
);
