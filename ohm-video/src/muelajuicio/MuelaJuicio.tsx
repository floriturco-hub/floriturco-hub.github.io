import narracion from "../../guion/muelajuicio/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Cierre,
  E0Salentarde,
  E1Tercerosmo,
  E2Mandibulap,
  E3Unadecadac,
  Gancho,
  T,
} from "./Escenas";

export const DURACION_MUELAJUICIO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const MuelaJuicio: React.FC = () => (
  <Short
    carpeta="muelajuicio"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.tarde, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "E0Salentarde", desde: T.tarde, hasta: T.terceros, render: (t0) => <E0Salentarde t0={t0} /> },
      { nombre: "E1Tercerosmo", desde: T.terceros, hasta: T.cruda, render: (t0) => <E1Tercerosmo t0={t0} /> },
      { nombre: "E2Mandibulap", desde: T.cruda, hasta: T.yp, render: (t0) => <E2Mandibulap t0={t0} /> },
      { nombre: "E3Unadecadac", desde: T.yp, hasta: T.eso, render: (t0) => <E3Unadecadac t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["salen tarde", T.tarde, T.terceros, C.purpleLight],
      ["terceros molares", T.terceros, T.cruda, C.yellow],
      ["mandíbula pequeña", T.cruda, T.yp, C.cyan],
      ["una de cada cinco", T.yp, T.eso, C.purpleLight],
    ]}
    tics={[0.6, T.empujan, T.juicio, T.encogio, T.falta]}
  />
);
