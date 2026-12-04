import narracion from "../../guion/olvidarsuenos/narracion.json";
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
  Hipocampo,
  Quimica,
  Truco,
  T,
} from "./Escenas";

export const DURACION_OLVIDARSUENOS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const OlvidarSuenos: React.FC = () => (
  <Short
    carpeta="olvidarsuenos"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.despiertas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.despiertas, hasta: T.rem, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Quimica", desde: T.rem, hasta: T.hipocampo, render: (t0) => <Quimica t0={t0} /> },
      { nombre: "Hipocampo", desde: T.hipocampo, hasta: T.yp, render: (t0) => <Hipocampo t0={t0} /> },
      { nombre: "Truco", desde: T.yp, hasta: T.eso, render: (t0) => <Truco t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["se esfuma en minutos", T.despiertas, T.rem, C.cyan],
      ["la fase REM", T.rem, T.hipocampo, C.purple],
      ["el hipocampo", T.hipocampo, T.yp, C.orange],
      ["el truco", T.yp, T.eso, C.yellow],
    ]}
    tics={[0.6, T.esfumo, T.apagada, T.graba, T.anotalo]}
  />
);
