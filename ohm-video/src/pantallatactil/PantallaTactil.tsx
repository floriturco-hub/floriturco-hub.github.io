import narracion from "../../guion/pantallatactil/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Calcula,
  Cierre,
  Gancho,
  Rejilla,
  Roba,
  Salchicha,
  T,
} from "./Escenas";

export const DURACION_PANTALLATACTIL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PantallaTactil: React.FC = () => (
  <Short
    carpeta="pantallatactil"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.celular, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.celular, hasta: T.bajo, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Rejilla", desde: T.bajo, hasta: T.cuerpo, render: (t0) => <Rejilla t0={t0} /> },
      { nombre: "Roba", desde: T.cuerpo, hasta: T.telefono, render: (t0) => <Roba t0={t0} /> },
      { nombre: "Calcula", desde: T.telefono, hasta: T.yp, render: (t0) => <Calcula t0={t0} /> },
      { nombre: "Salchicha", desde: T.yp, hasta: T.eso, render: (t0) => <Salchicha t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["con dedo sí, con guante no", T.celular, T.bajo, C.cyan],
      ["una rejilla invisible", T.bajo, T.cuerpo, C.cyan],
      ["el dedo roba carga", T.cuerpo, T.telefono, C.yellow],
      ["cientos de veces por segundo", T.telefono, T.yp, C.orange],
      ["la salchicha", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.guantes, T.carga, T.roba, T.calcula, T.salchicha]}
  />
);
