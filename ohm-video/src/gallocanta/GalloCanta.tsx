import narracion from "../../guion/gallocanta/narracion.json";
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
  Experimento,
  Gancho,
  Rango,
  RelojInt,
  T,
} from "./Escenas";

export const DURACION_GALLOCANTA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GalloCanta: React.FC = () => (
  <Short
    carpeta="gallocanta"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.antes, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.antes, hasta: T.despierta, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Experimento", desde: T.despierta, hasta: T.siguieron, render: (t0) => <Experimento t0={t0} /> },
      { nombre: "RelojInt", desde: T.siguieron, hasta: T.yp, render: (t0) => <RelojInt t0={t0} /> },
      { nombre: "Rango", desde: T.yp, hasta: T.eso, render: (t0) => <Rango t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Reloj interno", T.siguieron, T.yp, C.cyan],
      ["Jerarquía", T.yp, T.eso, C.yellow],
    ]}
    tics={[0.6, T.constante, T.reloj, T.rango]}
  />
);
