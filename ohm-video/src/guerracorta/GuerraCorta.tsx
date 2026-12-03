import narracion from "../../guion/guerracorta/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bombardeo,
  Bucle,
  Cierre,
  Gancho,
  Sultan,
  Ultimatum,
  T,
} from "./Escenas";

export const DURACION_GUERRACORTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GuerraCorta: React.FC = () => (
  <Short
    carpeta="guerracorta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ochocientos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ochocientos, hasta: T.morir, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Ultimatum", desde: T.morir, hasta: T.barcos, render: (t0) => <Ultimatum t0={t0} /> },
      { nombre: "Bombardeo", desde: T.barcos, hasta: T.yp, render: (t0) => <Bombardeo t0={t0} /> },
      { nombre: "Sultan", desde: T.yp, hasta: T.eso, render: (t0) => <Sultan t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Ultimátum", T.ultimatum, T.barcos, C.red],
      ["~40 minutos", T.barcos, T.yp, C.orange],
    ]}
    tics={[0.6, T.barcos, T.bandera]}
  />
);
