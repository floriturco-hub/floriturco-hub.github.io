import narracion from "../../guion/gatobigotes/narracion.json";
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
  Cortar,
  Gancho,
  Medida,
  Vibrisas,
  T,
} from "./Escenas";

export const DURACION_GATOBIGOTES_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const GatoBigotes: React.FC = () => (
  <Short
    carpeta="gatobigotes"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.gato, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.gato, hasta: T.vibrisas, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Vibrisas", desde: T.vibrisas, hasta: T.ancho, render: (t0) => <Vibrisas t0={t0} /> },
      { nombre: "Medida", desde: T.ancho, hasta: T.yp, render: (t0) => <Medida t0={t0} /> },
      { nombre: "Cortar", desde: T.yp, hasta: T.eso, render: (t0) => <Cortar t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["no son pelos normales", T.gato, T.vibrisas, C.yellow],
      ["vibrisas", T.vibrisas, T.ancho, C.cyan],
      ["una cinta métrica", T.ancho, T.yp, C.orange],
      ["¿si se los cortas?", T.yp, T.eso, C.red],
    ]}
    tics={[0.6, T.normales, T.terminaciones, T.cabe, T.desorientado]}
  />
);
