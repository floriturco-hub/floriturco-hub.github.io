import narracion from "../../guion/paredmueve/narracion.json";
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
  Foyers,
  Gancho,
  Neuronas,
  Prueba,
  T,
} from "./Escenas";

export const DURACION_PAREDMUEVE_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const ParedMueve: React.FC = () => (
  <Short
    carpeta="paredmueve"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.mira, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Bucle", desde: T.mira, hasta: T.cerebro, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Neuronas", desde: T.cerebro, hasta: T.efecto, render: (t0) => <Neuronas t0={t0} /> },
      { nombre: "Foyers", desde: T.efecto, hasta: T.ahora, render: (t0) => <Foyers t0={t0} /> },
      { nombre: "Prueba", desde: T.ahora, hasta: T.eso, render: (t0) => <Prueba t0={t0} /> },
      { nombre: "Cierre", desde: T.eso, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Neuronas cansadas = movimiento falso", T.inventa, T.efecto, C.yellow],
    ]}
    tics={[0.6, T.contrario, T.pared2]}
  />
);
