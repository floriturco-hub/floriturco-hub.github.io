import narracion from "../../guion/rociomanana/narracion.json";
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
  Gotas,
  Nubes,
  Punto,
  Vapor,
  T,
} from "./Escenas";

export const DURACION_ROCIOMANANA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RocioManana: React.FC = () => (
  <Short
    carpeta="rociomanana"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mananas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mananas, hasta: T.vapor, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Vapor", desde: T.vapor, hasta: T.cuando, render: (t0) => <Vapor t0={t0} /> },
      { nombre: "Gotas", desde: T.cuando, hasta: T.temperatura, render: (t0) => <Gotas t0={t0} /> },
      { nombre: "Punto", desde: T.temperatura, hasta: T.yp, render: (t0) => <Punto t0={t0} /> },
      { nombre: "Nubes", desde: T.yp, hasta: T.eso, render: (t0) => <Nubes t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["gotitas sin lluvia", T.mananas, T.vapor, C.cyan],
      ["el suelo se enfría", T.vapor, T.cuando, C.cyan],
      ["el vapor se vuelve agua", T.cuando, T.temperatura, C.yellow],
      ["punto de rocío", T.temperatura, T.yp, C.orange],
      ["la manta de nubes", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.pasto, T.pierden, T.convierte, T.escarcha, T.devuelven]}
  />
);
