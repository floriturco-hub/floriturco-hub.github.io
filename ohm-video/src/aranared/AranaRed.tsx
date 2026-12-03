import narracion from "../../guion/aranared/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Capa,
  Cierre,
  Gancho,
  Hilos,
  Patas,
  T,
} from "./Escenas";

export const DURACION_ARANARED_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const AranaRed: React.FC = () => (
  <Short
    carpeta="aranared"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.red, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.red, hasta: T.panama, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Patas", desde: T.panama, hasta: T.capa, render: (t0) => <Patas t0={t0} /> },
      { nombre: "Capa", desde: T.capa, hasta: T.yh, render: (t0) => <Capa t0={t0} /> },
      { nombre: "Hilos", desde: T.yh, hasta: T.eso, render: (t0) => <Hilos t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Pelos que casi no tocan el pegamento", T.pegamento, T.capa, C.cyan],
      ["Camina por los hilos secos", T.secos, T.eso, C.yellow],
    ]}
    tics={[0.6, T.puntas, T.radios]}
  />
);
