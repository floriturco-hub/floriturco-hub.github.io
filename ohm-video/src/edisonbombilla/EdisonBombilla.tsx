import narracion from "../../guion/edisonbombilla/narracion.json";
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
  Pelea,
  Rivales,
  Sistema,
  T,
} from "./Escenas";

export const DURACION_EDISONBOMBILLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const EdisonBombilla: React.FC = () => (
  <Short
    carpeta="edisonbombilla"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.ensenaron, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.ensenaron, hasta: T.otros, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Rivales", desde: T.otros, hasta: T.practica, render: (t0) => <Rivales t0={t0} /> },
      { nombre: "Sistema", desde: T.practica, hasta: T.yp, render: (t0) => <Sistema t0={t0} /> },
      { nombre: "Pelea", desde: T.yp, hasta: T.eso, render: (t0) => <Pelea t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Swan llegó antes", T.swan, T.practica, C.orange],
      ["El sistema", T.sistema, T.yp, C.yellow],
    ]}
    tics={[0.6, T.swan, T.sistema, T.uniendo]}
  />
);
