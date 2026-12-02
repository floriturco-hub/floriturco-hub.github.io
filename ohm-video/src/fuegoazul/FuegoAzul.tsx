import narracion from "../../guion/fuegoazul/narracion.json";
import {
  duracionShort,
  palabrasDe,
  Short,
  SIN_LOGO,
} from "../components/Short";
import { C } from "../theme";
import {
  Azufre,
  Bucle,
  Cierre,
  Gancho,
  Gases,
  Kawah,
  Lava,
  Mineros,
  RioAzul,
  T,
} from "./Escenas";

export const DURACION_FUEGO_AZUL_S = duracionShort(T.fin, SIN_LOGO);

// Retención (estilo.md §10): sin logo, final que empalma con el inicio, subtítulos.
export const FuegoAzul: React.FC = () => (
  <Short
    carpeta="fuegoazul"
    cola={SIN_LOGO}
    calidad="alta"
    palabras={palabrasDe(narracion)}
    fin={T.fin}
    escenas={[
      { nombre: "Gancho", desde: 0, hasta: T.en, render: (t0) => <Gancho t0={t0} /> },
      { nombre: "Kawah", desde: T.en, hasta: T.y, render: (t0) => <Kawah t0={t0} /> },
      { nombre: "Bucle", desde: T.y, hasta: T.no, render: (t0) => <Bucle t0={t0} /> },
      { nombre: "Lava", desde: T.no, hasta: T.lo, render: (t0) => <Lava t0={t0} /> },
      { nombre: "Azufre", desde: T.lo, hasta: T.por, render: (t0) => <Azufre t0={t0} /> },
      { nombre: "Gases", desde: T.por, hasta: T.parte, render: (t0) => <Gases t0={t0} /> },
      { nombre: "RioAzul", desde: T.parte, hasta: T.y2, render: (t0) => <RioAzul t0={t0} /> },
      { nombre: "Mineros", desde: T.y2, hasta: T.asi, render: (t0) => <Mineros t0={t0} /> },
      { nombre: "Cierre", desde: T.asi, hasta: T.fin, render: (t0) => <Cierre t0={t0} /> },
    ]}
    etiquetas={[
      ["Kawah Ijen, Indonesia", T.kawah, T.y, C.cyan],
      ["Azufre: llama azul", T.encienden, T.parte, C.cyan],
    ]}
    tics={[0.6, T.lo, T.encienden]}
  />
);
