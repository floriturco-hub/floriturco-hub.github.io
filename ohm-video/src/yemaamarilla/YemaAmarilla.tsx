import narracion from "../../guion/yemaamarilla/narracion.json";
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
  Comida,
  Gancho,
  Guarda,
  Pintar,
  T,
} from "./Escenas";

export const DURACION_YEMAAMARILLA_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const YemaAmarilla: React.FC = () => (
  <Short
    carpeta="yemaamarilla"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.algunas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.algunas, hasta: T.color, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Comida", desde: T.color, hasta: T.fabrica, render: (t0) => <Comida t0={t0} /> },
      { nombre: "Guarda", desde: T.fabrica, hasta: T.yp, render: (t0) => <Guarda t0={t0} /> },
      { nombre: "Pintar", desde: T.yp, hasta: T.eso, render: (t0) => <Pintar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["pálidas o naranjas", T.algunas, T.color, C.yellow],
      ["viene de la comida", T.color, T.fabrica, C.orange],
      ["los guarda en la yema", T.fabrica, T.yp, C.yellow],
      ["caléndula y pimentón", T.yp, T.eso, C.purple],
    ]}
    tics={[0.6, T.naranjas, T.zanahoria, T.palida, T.vuelve]}
  />
);
