import narracion from "../../guion/cometacola/narracion.json";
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
  Gas,
  Hielo,
  Lluvia,
  Viento,
  T,
} from "./Escenas";

export const DURACION_COMETACOLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CometaCola: React.FC = () => (
  <Short
    carpeta="cometacola"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cometa, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cometa, hasta: T.bola, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Hielo", desde: T.bola, hasta: T.acercarse, render: (t0) => <Hielo t0={t0} /> },
      { nombre: "Gas", desde: T.acercarse, hasta: T.viento, render: (t0) => <Gas t0={t0} /> },
      { nombre: "Viento", desde: T.viento, hasta: T.yp, render: (t0) => <Viento t0={t0} /> },
      { nombre: "Lluvia", desde: T.yp, hasta: T.eso, render: (t0) => <Lluvia t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no va detrás", T.cometa, T.bola, C.cyan],
      ["una bola de hielo", T.bola, T.acercarse, C.purple],
      ["el Sol lo despierta", T.acercarse, T.viento, C.orange],
      ["empujada por el Sol", T.viento, T.yp, C.yellow],
      ["lluvia de estrellas", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.detras, T.congelado, T.gas, T.lejos, T.lluvia]}
  />
);
