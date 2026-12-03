import narracion from "../../guion/remolachaorina/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Beeturia,
  Betanina,
  Bucle,
  Cierre,
  Gancho,
  Hierro,
  T,
} from "./Escenas";

export const DURACION_REMOLACHAORINA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const RemolachaOrina: React.FC = () => (
  <Short
    carpeta="remolachaorina"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.comiste, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.comiste, hasta: T.color, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Betanina", desde: T.color, hasta: T.pero, render: (t0) => <Betanina t0={t0} /> },
      { nombre: "Beeturia", desde: T.pero, hasta: T.yh, render: (t0) => <Beeturia t0={t0} /> },
      { nombre: "Hierro", desde: T.yh, hasta: T.eso, render: (t0) => <Hierro t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Le pasa a 1 de cada 10", T.beeturia, T.yh, C.purpleLight],
      ["Más frecuente con poco hierro", T.revisarlo, T.eso, C.yellow],
    ]}
    tics={[0.6, T.destruyen, T.beeturia]}
  />
);
