import narracion from "../../guion/cerebro10/narracion.json";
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
  Dormido,
  Energia,
  Gancho,
  Lesion,
  Mito,
  T,
} from "./Escenas";

export const DURACION_CEREBRO_DIEZ_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const CerebroDiez: React.FC = () => (
  <Short
    carpeta="cerebro10"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.peliculas, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.peliculas, hasta: T.mito, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Mito", desde: T.mito, hasta: T.pesa, render: (t0) => <Mito t0={t0} /> },
      { nombre: "Energia", desde: T.pesa, hasta: T.lesion, render: (t0) => <Energia t0={t0} /> },
      { nombre: "Lesion", desde: T.lesion, hasta: T.dormido, render: (t0) => <Lesion t0={t0} /> },
      { nombre: "Dormido", desde: T.dormido, hasta: T.no, render: (t0) => <Dormido t0={t0} /> },
      { nombre: "Cierre", desde: T.no, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Usas prácticamente todo", T.escaneres, T.pesa, C.cyan],
      ["2 % del peso, 20 % de la energía", T.gasta, T.lesion, C.yellow],
    ]}
    tics={[0.6, T.mito, T.suenos]}
  />
);
