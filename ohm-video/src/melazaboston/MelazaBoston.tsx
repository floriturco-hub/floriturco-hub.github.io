import narracion from "../../guion/melazaboston/narracion.json";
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
  Hoy,
  Ola,
  Tanqueta,
  T,
} from "./Escenas";

export const DURACION_MELAZABOSTON_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MelazaBoston: React.FC = () => (
  <Short
    carpeta="melazaboston"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.diecinueve, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.diecinueve, hasta: T.ocho, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Tanqueta", desde: T.ocho, hasta: T.partio, render: (t0) => <Tanqueta t0={t0} /> },
      { nombre: "Ola", desde: T.partio, hasta: T.yp, render: (t0) => <Ola t0={t0} /> },
      { nombre: "Hoy", desde: T.yp, hasta: T.eso, render: (t0) => <Hoy t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Pintado de marrón", T.marron, T.partio, C.orange],
      ["Ola a 50 km/h", T.ola, T.espesa, C.red],
    ]}
    tics={[0.6, T.partio, T.huele]}
  />
);
