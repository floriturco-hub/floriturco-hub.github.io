import narracion from "../../guion/rosaninos/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Unaregla,
  E1Todoblanco,
  E2Rosafuerte,
  E3Lastiendas,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_ROSANINOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RosaNinos: React.FC = () => (
  <Short
    carpeta="rosaninos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.regla, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Unaregla", desde: T.regla, hasta: T.veinte, render: (t0) => <E0Unaregla t0={t0} /> },
      { nombre: "E1Todoblanco", desde: T.veinte, hasta: T.dieciocho, render: (t0) => <E1Todoblanco t0={t0} /> },
      { nombre: "E2Rosafuerte", desde: T.dieciocho, hasta: T.yp, render: (t0) => <E2Rosafuerte t0={t0} /> },
      { nombre: "E3Lastiendas", desde: T.yp, hasta: T.eso, render: (t0) => <E3Lastiendas t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["una regla", T.regla, T.veinte, C.purpleLight],
      ["todo blanco", T.veinte, T.dieciocho, C.yellow],
      ["rosa = fuerte", T.dieciocho, T.yp, C.cyan],
      ["las tiendas", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.azul, T.lejia, T.delicado, T.tiendas]}
  />
);
