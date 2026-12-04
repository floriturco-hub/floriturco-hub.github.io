import narracion from "../../guion/unasmanchas/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Aire,
  Bucle,
  Cierre,
  Crece,
  Gancho,
  Golpes,
  Matriz,
  T,
} from "./Escenas";

export const DURACION_UNASMANCHAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const UnasManchas: React.FC = () => (
  <Short
    carpeta="unasmanchas"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.puntitos, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.puntitos, hasta: T.llaman, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Golpes", desde: T.llaman, hasta: T.fabrica, render: (t0) => <Golpes t0={t0} /> },
      { nombre: "Matriz", desde: T.fabrica, hasta: T.celulas, render: (t0) => <Matriz t0={t0} /> },
      { nombre: "Aire", desde: T.celulas, hasta: T.yp, render: (t0) => <Aire t0={t0} /> },
      { nombre: "Crece", desde: T.yp, hasta: T.eso, render: (t0) => <Crece t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no es calcio", T.puntitos, T.llaman, C.red],
      ["pequeños golpes", T.llaman, T.fabrica, C.orange],
      ["la fábrica de la uña", T.fabrica, T.celulas, C.cyan],
      ["aire atrapado", T.celulas, T.yp, C.yellow],
      ["3 mm al mes", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.calcio, T.golpes, T.muerdes, T.atrapando, T.cortarse]}
  />
);
