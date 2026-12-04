import narracion from "../../guion/pantostado/narracion.json";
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
  Igual,
  Quemar,
  Reaccion,
  Sabor,
  T,
} from "./Escenas";

export const DURACION_PANTOSTADO_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const PanTostado: React.FC = () => (
  <Short
    carpeta="pantostado"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.cuando, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.cuando, hasta: T.calentarse, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Reaccion", desde: T.calentarse, hasta: T.crea, render: (t0) => <Reaccion t0={t0} /> },
      { nombre: "Sabor", desde: T.crea, hasta: T.misma, render: (t0) => <Sabor t0={t0} /> },
      { nombre: "Igual", desde: T.misma, hasta: T.yp, render: (t0) => <Igual t0={t0} /> },
      { nombre: "Quemar", desde: T.yp, hasta: T.eso, render: (t0) => <Quemar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["color, olor y sabor", T.cuando, T.calentarse, C.orange],
      ["la reacción de Maillard", T.calentarse, T.crea, C.yellow],
      ["cientos de moléculas", T.crea, T.misma, C.orange],
      ["la misma reacción", T.misma, T.yp, C.cyan],
      ["no lo quemes", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.sabor, T.maillard, T.aroma, T.cafe, T.acrilamida]}
  />
);
