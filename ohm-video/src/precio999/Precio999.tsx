import narracion from "../../guion/precio999/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Barato,
  Bucle,
  Cierre,
  Experimento,
  Gancho,
  Lectura,
  Resultado,
  T,
} from "./Escenas";

export const DURACION_PRECIO999_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const Precio999: React.FC = () => (
  <Short
    carpeta="precio999"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.casualidad, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.casualidad, hasta: T.cerebro, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lectura", desde: T.cerebro, hasta: T.eso, render: (t0) => <Lectura t0={t0} /> },
      { nombre: "Barato", desde: T.eso, hasta: T.en, render: (t0) => <Barato t0={t0} /> },
      { nombre: "Experimento", desde: T.en, hasta: T.vendio, render: (t0) => <Experimento t0={t0} /> },
      { nombre: "Resultado", desde: T.vendio, hasta: T.eso2, render: (t0) => <Resultado t0={t0} /> },
      { nombre: "Cierre", desde: T.eso2, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Efecto del dígito izquierdo", T.efecto, T.en, C.yellow],
      ["Chicago + MIT", T.universidad, T.eso2, C.cyan],
    ]}
    tics={[0.6, T.digito, T.vendio]}
  />
);
