import narracion from "../../guion/codigobarras/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Bucle,
  Chicles,
  Cierre,
  Control,
  Digito,
  Gancho,
  Laser,
  Partes,
  T,
} from "./Escenas";

export const DURACION_CODIGO_BARRAS_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CodigoBarras: React.FC = () => (
  <Short
    carpeta="codigobarras"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.compras, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.compras, hasta: T.numeros, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Laser", desde: T.numeros, hasta: T.cada, render: (t0) => <Laser t0={t0} /> },
      { nombre: "Digito", desde: T.cada, hasta: T.primeros, render: (t0) => <Digito t0={t0} /> },
      { nombre: "Partes", desde: T.primeros, hasta: T.ultimo, render: (t0) => <Partes t0={t0} /> },
      { nombre: "Control", desde: T.ultimo, hasta: T.primero2, render: (t0) => <Control t0={t0} /> },
      { nombre: "Chicles", desde: T.primero2, hasta: T.eso, render: (t0) => <Chicles t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Negro absorbe, blanco refleja", T.negras, T.cada, C.yellow],
      ["1974: un paquete de chicles", T.chicles, T.eso, C.yellow],
    ]}
    tics={[0.6, T.instante, T.chicles]}
  />
);
